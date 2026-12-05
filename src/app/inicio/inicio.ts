import { Component, output, signal } from '@angular/core';
import { AULAQUEST, FORMACION, PERFIL, PINATECH, STACK } from '../datos/secciones';

/**
 * Página de inicio pensada para quien quiere ver la información rápido: todo lo del cuarto
 * en una sola página, sin 3D. Desde acá se puede entrar al cuarto.
 */
@Component({
  selector: 'app-inicio',
  templateUrl: './inicio.html',
  styleUrl: './inicio.css',
})
export class Inicio {
  readonly entrar = output<void>();

  protected readonly perfil = PERFIL;
  protected readonly pinatech = PINATECH;
  protected readonly aulaquest = AULAQUEST;
  protected readonly stack = STACK;
  protected readonly formacion = FORMACION;
  protected readonly indice = [
    { id: 'proyectos', nombre: 'Proyectos' },
    { id: 'stack', nombre: 'Stack' },
    { id: 'formacion', nombre: 'Formación' },
    { id: 'contacto', nombre: 'Contacto' },
  ];
  protected readonly foto = signal(0);
  protected readonly copiado = signal(false);

  /** Baja hasta la sección sin tocar el hash, que se usa para saber si mostrar el cuarto. */
  protected irA(evento: Event, id: string): void {
    evento.preventDefault();
    const reducido = matchMedia('(prefers-reduced-motion: reduce)').matches;
    document.getElementById(id)?.scrollIntoView({ behavior: reducido ? 'auto' : 'smooth', block: 'start' });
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
