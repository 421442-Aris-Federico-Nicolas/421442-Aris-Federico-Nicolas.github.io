import { Component, signal } from '@angular/core';
import { Cuarto } from './cuarto/cuarto';
import { Inicio } from './inicio/inicio';
import { aplicarPreferencias, contenido } from './datos/preferencias';

type Vista = 'inicio' | 'cuarto';

/** El cuarto vive en #cuarto, así se puede compartir el link directo y el botón atrás del navegador vuelve al inicio. */
const HASH_CUARTO = '#cuarto';
const vistaActual = (): Vista => (location.hash === HASH_CUARTO ? 'cuarto' : 'inicio');

/**
 * Arranca en la página de inicio, que es liviana y tiene toda la información.
 * El cuarto (Three.js y la escena) se descarga recién cuando alguien pide verlo.
 */
@Component({
  selector: 'app-root',
  imports: [Inicio, Cuarto],
  template: `
    @if (vista() === 'inicio') {
      <app-inicio (entrar)="irAlCuarto()" />
    } @else {
      @defer {
        <app-cuarto (salir)="irAlInicio()" />
      } @loading (after 150ms; minimum 400ms) {
        <div class="cargando" role="status">{{ ui.general.cargandoCuarto }}</div>
      } @error {
        <div class="cargando" role="alert">
          {{ ui.general.errorCuarto }}
          <button type="button" (click)="irAlInicio()">{{ ui.general.volverInicio }}</button>
        </div>
      }
    }
  `,
  styles: `
    .cargando {
      height: 100dvh;
      display: grid;
      place-content: center;
      justify-items: center;
      gap: 14px;
      color: #C9C6E8;
      font: 500 16px var(--texto);
    }
    .cargando button {
      border: 0;
      border-radius: 999px;
      padding: 10px 20px;
      background: var(--amarillo);
      color: #1B1530;
      font-weight: 600;
      cursor: pointer;
    }
  `,
  host: { '(window:hashchange)': 'alCambiarHash()' },
})
export class App {
  protected readonly vista = signal<Vista>(vistaActual());
  protected get ui() { return contenido().ui; }

  constructor() {
    aplicarPreferencias();
  }
  /** Dónde estaba el scroll del inicio, para volver al mismo lugar al salir del cuarto. */
  private scrollInicio = 0;

  protected irAlCuarto(): void {
    this.scrollInicio = window.scrollY;
    location.hash = HASH_CUARTO;
  }

  protected irAlInicio(): void {
    // Si llegamos al cuarto desde el inicio, volver atrás deja el historial como estaba
    if (history.state?.desdeInicio) { history.back(); return; }
    history.pushState(null, '', location.pathname + location.search);
    this.mostrar('inicio');
  }

  protected alCambiarHash(): void {
    const v = vistaActual();
    if (v === 'cuarto' && this.vista() === 'inicio') history.replaceState({ desdeInicio: true }, '');
    this.mostrar(v);
  }

  private mostrar(v: Vista): void {
    if (v === this.vista()) return;
    this.vista.set(v);
    const y = v === 'inicio' ? this.scrollInicio : 0;
    requestAnimationFrame(() => window.scrollTo({ top: y, behavior: 'instant' }));
  }
}
