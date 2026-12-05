import { Component, ElementRef, computed, effect, input, output, signal, viewChild } from '@angular/core';
import { FormularioContacto } from '../contacto/formulario';
import { LogoPipe } from '../datos/logos';
import { contenido } from '../datos/preferencias';
import { ENLACES, Seccion, SeccionId } from '../datos/secciones';

@Component({
  selector: 'app-panel',
  imports: [FormularioContacto, LogoPipe],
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

  protected readonly enlaces = ENLACES;
  protected get perfil() { return contenido().perfil; }
  protected get pinatech() { return contenido().pinatech; }
  protected get aulaquest() { return contenido().aulaquest; }
  protected get stack() { return contenido().stack; }
  protected get formacion() { return contenido().formacion; }
  protected get ui() { return contenido().ui; }
  protected readonly foto = signal(0);
  protected readonly sinFoto = signal(false);
  protected readonly seccion = computed(() => contenido().secciones.find((s) => s.id === this.id()) ?? null);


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
}
