import { Component, input, signal } from '@angular/core';
import { contenido } from '../datos/preferencias';
import { CONTACTO, ENLACES } from '../datos/secciones';

type Estado = 'listo' | 'enviando' | 'enviado' | 'error';
type Motivo = 'noConectado' | 'error' | 'sinConexion';

/**
 * Formulario para escribirme sin mostrar el email en la página. Los mensajes salen por Web3Forms
 * y llegan a mi casilla con el email de quien escribe como dirección de respuesta.
 */
@Component({
  selector: 'app-formulario-contacto',
  templateUrl: './formulario.html',
  styleUrl: './formulario.css',
  host: { '[class.oscuro]': 'tono() === "oscuro"' },
})
export class FormularioContacto {
  readonly tono = input<'claro' | 'oscuro'>('claro');
  /** Prefijo para los id de los campos, por si hay más de un formulario en pantalla. */
  readonly prefijo = input('contacto');

  protected readonly enlaces = ENLACES;
  protected get t() { return contenido().ui.formulario; }
  protected readonly estado = signal<Estado>('listo');
  /** Qué mensaje de error mostrar; se guarda la clave y no el texto, así cambia con el idioma. */
  protected readonly error = signal<Motivo>('error');

  protected async enviar(evento: SubmitEvent): Promise<void> {
    evento.preventDefault();
    const form = evento.target as HTMLFormElement;
    if (!form.reportValidity() || this.estado() === 'enviando') return;

    const datos = new FormData(form);
    if (datos.get('botcheck')) return; // Lo completó un bot

    if (!CONTACTO.clave) {
      this.fallar('noConectado');
      return;
    }

    this.estado.set('enviando');
    const nombre = String(datos.get('nombre') ?? '').trim();
    const empresa = String(datos.get('empresa') ?? '').trim();
    let respuesta: Response;
    try {
      respuesta = await fetch(CONTACTO.servicio, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          access_key: CONTACTO.clave,
          subject: `${this.t.asunto} ${nombre}${empresa ? ` (${empresa})` : ''}`,
          from_name: 'Portfolio de Federico Aris',
          nombre,
          email: String(datos.get('email') ?? '').trim(),
          empresa: empresa || this.t.sinEmpresa,
          mensaje: String(datos.get('mensaje') ?? '').trim(),
        }),
      });
    } catch (e) {
      // No llegó a salir: sin internet, un bloqueador o una página que no deja conectarse a otros sitios
      console.warn('Formulario de contacto: no se pudo conectar con Web3Forms', e);
      this.fallar('sinConexion');
      return;
    }
    const resultado = await respuesta.json().catch(() => null);
    if (!respuesta.ok || !resultado?.success) {
      console.warn('Formulario de contacto: Web3Forms rechazó el envío', respuesta.status, resultado?.body?.message ?? resultado);
      this.fallar('error');
      return;
    }
    this.estado.set('enviado');
    form.reset();
  }

  protected otroMensaje(): void {
    this.estado.set('listo');
  }

  private fallar(motivo: Motivo): void {
    this.error.set(motivo);
    this.estado.set('error');
  }
}
