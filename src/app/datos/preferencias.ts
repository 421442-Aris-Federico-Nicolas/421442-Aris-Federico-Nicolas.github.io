import { computed, effect, signal } from '@angular/core';
import { EN } from './secciones.en';
import { Contenido, ES } from './secciones';

export type Idioma = 'es' | 'en';
export type Tema = 'claro' | 'oscuro';

/** localStorage puede fallar (modo privado, iframes), así que todo pasa por acá. */
function leer(clave: string): string | null {
  try { return localStorage.getItem(clave); } catch { return null; }
}
function guardar(clave: string, valor: string): void {
  try { localStorage.setItem(clave, valor); } catch { /* sin almacenamiento, no se recuerda */ }
}

/** Primero lo que eligió la persona; si nunca eligió, el idioma del navegador (español si no es inglés). */
function idiomaInicial(): Idioma {
  const guardado = leer('idioma');
  if (guardado === 'es' || guardado === 'en') return guardado;
  const preferidos = navigator.languages?.length ? navigator.languages : [navigator.language];
  const primero = preferidos.find((l) => /^(es|en)\b/i.test(l)) ?? 'es';
  return primero.toLowerCase().startsWith('en') ? 'en' : 'es';
}

/** El tema ya lo aplica index.html antes de arrancar, para que no haya un parpadeo. */
function temaInicial(): Tema {
  const actual = document.documentElement.dataset['tema'];
  if (actual === 'claro' || actual === 'oscuro') return actual;
  return matchMedia('(prefers-color-scheme: light)').matches ? 'claro' : 'oscuro';
}

export const idioma = signal<Idioma>(idiomaInicial());
export const tema = signal<Tema>(temaInicial());

/** Todo el contenido y los textos de la interfaz en el idioma elegido. */
export const contenido = computed<Contenido>(() => (idioma() === 'en' ? EN : ES));

export function cambiarIdioma(nuevo: Idioma): void {
  idioma.set(nuevo);
  guardar('idioma', nuevo);
}

export function alternarTema(): void {
  const nuevo: Tema = tema() === 'oscuro' ? 'claro' : 'oscuro';
  tema.set(nuevo);
  guardar('tema', nuevo);
}

/** Refleja el idioma y el tema en el documento: lang, título, descripción y data-tema. Se llama una vez al arrancar. */
export function aplicarPreferencias(): void {
  effect(() => {
    const c = contenido();
    document.documentElement.lang = idioma();
    document.title = c.ui.meta.titulo;
    document.querySelector('meta[name="description"]')?.setAttribute('content', c.ui.meta.descripcion);
  });
  effect(() => {
    document.documentElement.dataset['tema'] = tema();
    document.querySelector('meta[name="theme-color"]')?.setAttribute('content', tema() === 'oscuro' ? '#12132A' : '#FBFAF7');
  });
}
