import { Pipe, PipeTransform } from '@angular/core';

/**
 * Logo de cada tecnología, en public/assets/stack (Devicon, MIT; Spring Security, .NET y Mercado Pago
 * de Simple Icons, CC0). Zipnova, Testcontainers y los agentes de IA usan íconos genéricos propios.
 */
const LOGOS: Record<string, string> = {
  'java': 'java',
  'spring boot': 'spring-boot',
  'spring': 'spring-boot',
  'spring security': 'spring-security',
  'spring security y jwt': 'spring-security',
  'jpa / hibernate': 'hibernate',
  'c#': 'csharp',
  '.net': 'dotnet',
  'angular': 'angular',
  'typescript': 'typescript',
  'javascript': 'javascript',
  'html': 'html',
  'css': 'css',
  'postgresql': 'postgresql',
  'sql server': 'sql-server',
  'mysql': 'mysql',
  'mongodb': 'mongodb',
  'docker': 'docker',
  'git': 'git',
  'github actions': 'github-actions',
  'ci con github actions': 'github-actions',
  'postman': 'postman',
  'linux': 'linux',
  'flyway': 'flyway',
  'kafka': 'kafka',
  'electron': 'electron',
  'junit': 'junit',
  'vitest': 'vitest',
  'testcontainers': 'contenedores',
  'mercado pago': 'mercadopago',
  'integración con mercado pago': 'mercadopago',
  'zipnova': 'paquete',
  'trabajo con agentes de ia': 'ia',
  'claude code': 'ia',
  'codex': 'ia',
  // Nombres de la versión en inglés
  'spring security and jwt': 'spring-security',
  'mercado pago integration': 'mercadopago',
  'ci with github actions': 'github-actions',
  'working with ai agents': 'ia',
  'linkedin': 'linkedin',
  'github': 'github',
};

/** Ruta del logo de una tecnología, ignorando la versión ("Java 21" usa el de Java), o null si no tiene. */
export function logoDe(nombre: string): string | null {
  const clave = nombre.toLowerCase().replace(/\s+\d+$/, '').trim();
  const archivo = LOGOS[clave];
  return archivo ? `assets/stack/${archivo}.svg` : null;
}

@Pipe({ name: 'logo' })
export class LogoPipe implements PipeTransform {
  transform(nombre: string): string | null {
    return logoDe(nombre);
  }
}
