import { Component, computed, output, signal } from '@angular/core';
import { FormularioContacto } from '../contacto/formulario';
import { LogoPipe } from '../datos/logos';
import { Idioma, alternarTema, cambiarIdioma, contenido, idioma, tema } from '../datos/preferencias';
import { ENLACES } from '../datos/secciones';
import { Aparecer, Contar, EnPantalla, Reactivo } from './movimiento';

/**
 * Página de inicio pensada para quien quiere ver la información rápido: todo lo del cuarto
 * en una sola página, sin 3D. Desde acá se puede entrar al cuarto.
 */
@Component({
  selector: 'app-inicio',
  imports: [FormularioContacto, LogoPipe, Aparecer, Contar, Reactivo, EnPantalla],
  templateUrl: './inicio.html',
  styleUrl: './inicio.css',
  host: { '[class.claro]': 'tema() === "claro"' },
})
export class Inicio {
  readonly entrar = output<void>();

  protected readonly enlaces = ENLACES;
  protected readonly idioma = idioma;
  protected readonly tema = tema;
  protected readonly c = contenido;
  protected readonly foto = signal(0);

  protected get ui() { return contenido().ui; }

  protected readonly indice = computed(() => {
    const n = contenido().ui.inicio.nav;
    return [
      { id: 'proyectos', nombre: n.proyectos },
      { id: 'trabajo', nombre: n.trabajo },
      { id: 'stack', nombre: n.stack },
      { id: 'formacion', nombre: n.formacion },
      { id: 'contacto', nombre: n.contacto },
    ];
  });

  /** Todas las tecnologías del stack, dos veces seguidas para que la cinta se repita sin cortes. */
  protected readonly cinta = computed(() => {
    const todas = contenido().stack.flatMap((g) => g.items);
    return { n: todas.length, items: [...todas, ...todas] };
  });

  protected cambiarIdioma(nuevo: Idioma): void {
    cambiarIdioma(nuevo);
  }

  protected alternarTema(): void {
    alternarTema();
  }

  /** Baja hasta la sección sin tocar el hash, que se usa para saber si mostrar el cuarto. */
  protected irA(evento: Event, id: string): void {
    evento.preventDefault();
    const reducido = matchMedia('(prefers-reduced-motion: reduce)').matches;
    document.getElementById(id)?.scrollIntoView({ behavior: reducido ? 'auto' : 'smooth', block: 'start' });
  }
}
