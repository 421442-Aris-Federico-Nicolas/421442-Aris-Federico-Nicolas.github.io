import { DestroyRef, Directive, ElementRef, afterNextRender, effect, inject, input, numberAttribute } from '@angular/core';

/*
 * Movimiento de la página de inicio. Todo se escucha con addEventListener y no con eventos de Angular:
 * en una app sin zone.js eso evita que cada movimiento del mouse dispare una detección de cambios.
 * Con "reducir movimiento" activado en el sistema, nada se anima y todo se muestra de entrada.
 */

const reducido = () => matchMedia('(prefers-reduced-motion: reduce)').matches;
const punteroFino = () => matchMedia('(hover: hover) and (pointer: fine)').matches;

/** Un único observador para todos los elementos que aparecen al hacer scroll. */
let observador: IntersectionObserver | null = null;
const alAparecer = new WeakMap<Element, () => void>();
function observar(el: Element, accion: () => void): () => void {
  if (typeof IntersectionObserver === 'undefined') { accion(); return () => {}; }
  observador ??= new IntersectionObserver(
    (entradas) => {
      for (const e of entradas) {
        if (!e.isIntersecting) continue;
        alAparecer.get(e.target)?.();
        alAparecer.delete(e.target);
        observador!.unobserve(e.target);
      }
    },
    { rootMargin: '0px 0px -8% 0px', threshold: 0.12 },
  );
  alAparecer.set(el, accion);
  observador.observe(el);
  return () => { alAparecer.delete(el); observador?.unobserve(el); };
}

/** Sube y aparece la primera vez que entra en pantalla. El número es la demora en milisegundos. */
@Directive({ selector: '[aparecer]', host: { class: 'aparece', '[style.--retraso.ms]': 'retraso()' } })
export class Aparecer {
  readonly retraso = input(0, { alias: 'aparecer', transform: (v: unknown) => numberAttribute(v, 0) });

  constructor() {
    const el = inject(ElementRef<HTMLElement>).nativeElement as HTMLElement;
    let quitar = () => {};
    afterNextRender(() => {
      if (reducido()) { el.classList.add('visible'); return; }
      quitar = observar(el, () => el.classList.add('visible'));
    });
    inject(DestroyRef).onDestroy(() => quitar());
  }
}

/** Cuenta desde cero hasta el número la primera vez que se ve ("250+" cuenta hasta 250 y conserva el "+"). */
@Directive({ selector: '[contar]' })
export class Contar {
  readonly valor = input.required<string>({ alias: 'contar' });

  constructor() {
    const el = inject(ElementRef<HTMLElement>).nativeElement as HTMLElement;
    let quitar = () => {};
    let cuadro = 0;
    // El texto lo pone la directiva (el elemento va vacío en el template), así el conteo no pisa a Angular
    effect(() => { el.textContent = this.valor(); });
    afterNextRender(() => {
      const partes = /^(\d+)(.*)$/.exec(this.valor());
      const final = partes ? Number(partes[1]) : NaN;
      if (!partes || reducido() || final < 5) return;
      const resto = partes[2];
      el.textContent = `0${resto}`;
      quitar = observar(el, () => {
        const inicio = performance.now();
        const duracion = 1100;
        const paso = (ahora: number) => {
          const t = Math.min(1, (ahora - inicio) / duracion);
          const suave = 1 - Math.pow(1 - t, 3);
          el.textContent = `${Math.round(final * suave)}${resto}`;
          if (t < 1) cuadro = requestAnimationFrame(paso);
        };
        cuadro = requestAnimationFrame(paso);
      });
    });
    inject(DestroyRef).onDestroy(() => { quitar(); cancelAnimationFrame(cuadro); });
  }
}

/**
 * Tarjeta que reacciona al mouse: un brillo sigue al cursor (variables --x y --y) y, si se pide,
 * la tarjeta se inclina apenas hacia donde está el puntero (--rx y --ry, en grados).
 */
@Directive({ selector: '[reactivo]', host: { class: 'reactivo' } })
export class Reactivo {
  /** Inclinación máxima en grados; 0 deja solo el brillo. */
  readonly inclinacion = input(0, { alias: 'reactivo', transform: (v: unknown) => numberAttribute(v, 0) });

  constructor() {
    const el = inject(ElementRef<HTMLElement>).nativeElement as HTMLElement;
    let quitar = () => {};
    afterNextRender(() => {
      if (!punteroFino()) return;
      let cuadro = 0;
      let x = 0;
      let y = 0;
      const pintar = () => {
        cuadro = 0;
        const r = el.getBoundingClientRect();
        const px = x - r.left;
        const py = y - r.top;
        el.style.setProperty('--x', `${px}px`);
        el.style.setProperty('--y', `${py}px`);
        const max = reducido() ? 0 : this.inclinacion();
        if (max) {
          el.style.setProperty('--ry', `${((px / r.width) - 0.5) * 2 * max}deg`);
          el.style.setProperty('--rx', `${(0.5 - (py / r.height)) * 2 * max}deg`);
        }
      };
      const mover = (e: PointerEvent) => {
        x = e.clientX;
        y = e.clientY;
        if (!cuadro) cuadro = requestAnimationFrame(pintar);
      };
      const salir = () => {
        cancelAnimationFrame(cuadro);
        cuadro = 0;
        el.style.removeProperty('--rx');
        el.style.removeProperty('--ry');
      };
      el.addEventListener('pointermove', mover, { passive: true });
      el.addEventListener('pointerleave', salir, { passive: true });
      quitar = () => {
        el.removeEventListener('pointermove', mover);
        el.removeEventListener('pointerleave', salir);
        cancelAnimationFrame(cuadro);
      };
    });
    inject(DestroyRef).onDestroy(() => quitar());
  }
}

/** Pone la clase "en-pantalla" mientras el elemento se ve, para pausar animaciones continuas cuando no. */
@Directive({ selector: '[enPantalla]' })
export class EnPantalla {
  constructor() {
    const el = inject(ElementRef<HTMLElement>).nativeElement as HTMLElement;
    let obs: IntersectionObserver | null = null;
    afterNextRender(() => {
      if (typeof IntersectionObserver === 'undefined') { el.classList.add('en-pantalla'); return; }
      obs = new IntersectionObserver(([e]) => el.classList.toggle('en-pantalla', e.isIntersecting));
      obs.observe(el);
    });
    inject(DestroyRef).onDestroy(() => obs?.disconnect());
  }
}

/** Botón "magnético": se corre unos píxeles hacia el cursor mientras está encima. */
@Directive({ selector: '[iman]', host: { class: 'iman' } })
export class Iman {
  constructor() {
    const el = inject(ElementRef<HTMLElement>).nativeElement as HTMLElement;
    let quitar = () => {};
    afterNextRender(() => {
      if (!punteroFino() || reducido()) return;
      let cuadro = 0;
      let x = 0;
      let y = 0;
      const pintar = () => {
        cuadro = 0;
        const r = el.getBoundingClientRect();
        const dx = (x - (r.left + r.width / 2)) / (r.width / 2);
        const dy = (y - (r.top + r.height / 2)) / (r.height / 2);
        el.style.setProperty('--mx', `${dx * 6}px`);
        el.style.setProperty('--my', `${dy * 4}px`);
      };
      const mover = (e: PointerEvent) => {
        x = e.clientX;
        y = e.clientY;
        if (!cuadro) cuadro = requestAnimationFrame(pintar);
      };
      const salir = () => {
        cancelAnimationFrame(cuadro);
        cuadro = 0;
        el.style.removeProperty('--mx');
        el.style.removeProperty('--my');
      };
      el.addEventListener('pointermove', mover, { passive: true });
      el.addEventListener('pointerleave', salir, { passive: true });
      quitar = () => {
        el.removeEventListener('pointermove', mover);
        el.removeEventListener('pointerleave', salir);
        cancelAnimationFrame(cuadro);
      };
    });
    inject(DestroyRef).onDestroy(() => quitar());
  }
}
