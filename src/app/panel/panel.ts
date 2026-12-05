import { Component, ElementRef, computed, effect, input, output, signal, viewChild } from '@angular/core';
import { AULAQUEST, FORMACION, PERFIL, PINATECH, SECCIONES, STACK, Seccion, SeccionId } from '../datos/secciones';

@Component({
  selector: 'app-panel',
  templateUrl: './panel.html',
  styleUrl: './panel.css',
  host: {
    role: 'dialog',
    'aria-modal': 'true',
    '[attr.aria-label]': 'seccion()?.nombre ?? null',
    '[attr.aria-hidden]': 'id() === null ? "true" : null',
    '[class.abierto]': 'id() !== null',
    '(document:keydown.escape)': 'cerrar.emit()',
  },
})
export class Panel {
  readonly id = input<SeccionId | null>(null);
  readonly anterior = input.required<Seccion>();
  readonly siguiente = input.required<Seccion>();
  readonly cerrar = output<void>();
  readonly ir = output<SeccionId>();

  protected readonly perfil = PERFIL;
  protected readonly pinatech = PINATECH;
  protected readonly aulaquest = AULAQUEST;
  protected readonly stack = STACK;
  protected readonly formacion = FORMACION;
  protected readonly foto = signal(0);
  protected readonly copiado = signal(false);
  protected readonly sinFoto = signal(false);
  protected readonly seccion = computed(() => SECCIONES.find((s) => s.id === this.id()) ?? null);


  private readonly cuerpo = viewChild<ElementRef<HTMLElement>>('cuerpo');
  private readonly botonCerrar = viewChild<ElementRef<HTMLButtonElement>>('botonCerrar');

  constructor() {
    effect(() => {
      if (this.id()) {
        this.foto.set(0);
        queueMicrotask(() => {
          this.cuerpo()?.nativeElement.scrollTo({ top: 0 });
          this.botonCerrar()?.nativeElement.focus({ preventScroll: true, focusVisible: false } as FocusOptions);
        });
      }
    });
  }

  protected copiar(): void {
    const listo = () => {
      this.copiado.set(true);
      setTimeout(() => this.copiado.set(false), 2000);
    };
    // Si el navegador no deja usar el portapapeles moderno, usamos el método clásico
    const respaldo = () => {
      const t = document.createElement('textarea');
      t.value = this.perfil.email;
      t.style.position = 'fixed';
      t.style.opacity = '0';
      document.body.appendChild(t);
      t.select();
      try { if (document.execCommand('copy')) listo(); } finally { t.remove(); }
    };
    if (navigator.clipboard?.writeText) navigator.clipboard.writeText(this.perfil.email).then(listo, respaldo);
    else respaldo();
  }
}
