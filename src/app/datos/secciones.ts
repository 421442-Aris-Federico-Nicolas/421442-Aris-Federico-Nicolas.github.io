export type SeccionId = 'sobre' | 'pinatech' | 'aulaquest' | 'stack' | 'formacion' | 'contacto';

export interface Seccion {
  id: SeccionId;
  /** Nombre corto que se muestra en la etiqueta flotante y en la navegación. */
  nombre: string;
  /** Objeto del cuarto que representa la sección. */
  objeto: string;
}

export const SECCIONES: Seccion[] = [
  { id: 'sobre', nombre: 'Sobre mí', objeto: 'El cuadro' },
  { id: 'pinatech', nombre: 'Pinatech', objeto: 'El monitor' },
  { id: 'aulaquest', nombre: 'AulaQuest', objeto: 'El póster' },
  { id: 'stack', nombre: 'Stack', objeto: 'La PC' },
  { id: 'formacion', nombre: 'Formación', objeto: 'La biblioteca' },
  { id: 'contacto', nombre: 'Contacto', objeto: 'El celular' },
];

export const PERFIL = {
  nombre: 'Federico Aris',
  nombreCompleto: 'Federico Nicolás Aris',
  rol: 'Desarrollador Full Stack',
  ubicacion: 'Córdoba, Argentina',
  github: 'https://github.com/Aris-Federico',
  linkedin: 'https://www.linkedin.com/in/federico-nicolas-aris-1001b6199/',
  cv: 'cv/Federico_Aris_CV.pdf',
  disponible: 'Córdoba (híbrido) o remoto',
  resumen:
    'Desarrollo aplicaciones web completas, con Java y Spring Boot en el backend y Angular en el frontend. Mi proyecto principal es Pinatech, un e-commerce que diseñé, programé y mantengo en producción.',
  bio: 'Estudio la Tecnicatura Universitaria en Programación en la UTN FRC, después de cursar tres años de Ingeniería en Sistemas. Me enfoco en el backend: modelos de datos consistentes, APIs seguras e integraciones confiables con servicios externos.',
  datos: <{ titulo: string; valor: string; tecnologias?: string[] }[]>[
    { titulo: 'Ubicación', valor: 'Córdoba, Argentina' },
    { titulo: 'Modalidad', valor: 'Híbrido o remoto' },
    { titulo: 'Stack principal', valor: 'Java, Spring, Angular', tecnologias: ['Java', 'Spring Boot', 'Angular'] },
    { titulo: 'Idiomas', valor: 'Español, inglés B2' },
  ],
};

/**
 * El formulario de contacto manda los mensajes con Web3Forms, así el email no aparece en la página.
 * La clave de acceso se saca gratis en https://web3forms.com y es pública por diseño: solo sirve para
 * enviar mensajes a la casilla con la que se creó.
 */
export const CONTACTO = {
  servicio: 'https://api.web3forms.com/submit',
  clave: '4d43ab08-b055-4f4a-942c-6fefe9aff76d',
};

export const PINATECH = {
  sitio: 'https://pinatech.com.ar',
  codigo: 'https://github.com/Aris-Federico/Pinatech',
  intro: [
    'Pinatech es una tienda online de hardware y servicio técnico de Córdoba. Vende componentes y periféricos con envío a todo el país, y recibe equipos para reparar.',
    'La diseñé y programé solo, de punta a punta: el modelo de datos, la API, el frontend, las integraciones de pago y envío y el despliegue. Ya está en producción en pinatech.com.ar.',
  ],
  funciones: [
    {
      titulo: 'Catálogo',
      detalle: 'Productos con especificaciones, imágenes y variantes de color. Búsqueda, filtros por categoría, marca y precio, y distintos criterios de orden.',
    },
    {
      titulo: 'Compra y pago',
      detalle: 'Carrito y checkout con Mercado Pago o transferencia bancaria, que tiene 15% de descuento. El comprobante de la transferencia lo revisa un administrador.',
    },
    {
      titulo: 'Envíos',
      detalle: 'Cotización de envío a domicilio en el checkout con la API de Zipnova, y seguimiento del paquete por webhooks.',
    },
    {
      titulo: 'Stock con reservas',
      detalle: 'Al crear un pedido se reservan las unidades. Si no se paga a tiempo, un proceso programado cancela el pedido y libera el stock.',
    },
    {
      titulo: 'Servicio técnico',
      detalle: 'El cliente abre un ticket con adjuntos. Un administrador le asigna un técnico, que carga diagnóstico, presupuesto y estado; cada cambio queda en el historial.',
    },
    {
      titulo: 'Panel de administración',
      detalle: 'Resumen del negocio, ventas, alta y edición de productos, e inventario con ajustes manuales de stock que piden un motivo.',
    },
  ],
  decisiones: [
    'Monolito modular en Spring Boot: catálogo, inventario, pedidos, pagos y servicio técnico viven en módulos separados, cada uno con sus controladores, servicios y DTOs.',
    'Sesiones con JWT de corta duración y refresh tokens rotativos en cookies HttpOnly. Los permisos de cliente, técnico y administrador se validan en la API, no solo en Angular.',
    'El backend recalcula todos los precios y cada pedido guarda una copia del precio al momento de la compra, así un cambio en el catálogo no altera pedidos viejos.',
    'Los webhooks de Mercado Pago y Zipnova se verifican contra el proveedor antes de cambiar un pedido, y pagos, reservas y reembolsos son idempotentes.',
    'Esquema de base versionado con Flyway, entornos con Docker Compose y CI en GitHub Actions que corre los tests y arma las imágenes.',
  ],
  stack: ['Java 21', 'Spring Boot 3', 'Angular 21', 'PostgreSQL 17', 'Spring Security', 'Flyway', 'Docker', 'GitHub Actions', 'Mercado Pago', 'Zipnova'],
  galeria: [
    { src: 'assets/pinatech.webp', alt: 'Portada de Pinatech con su mascota, un perro con un destornillador', proporcion: '2.36 / 1' },
    // Capturas del sitio real en pinatech.com.ar
    { src: 'assets/pinatech-inicio.webp', alt: 'Página de inicio de pinatech.com.ar con el banner de envíos a todo el país', proporcion: '791 / 500' },
    { src: 'assets/pinatech-login.webp', alt: 'Pantalla de inicio de sesión de pinatech.com.ar', proporcion: '791 / 500' },
    { src: 'assets/pinatech-catalogo.webp', alt: 'Catálogo de pinatech.com.ar con filtros por categoría, marca y precio, y tarjetas de productos', proporcion: '791 / 500' },
    { src: 'assets/pinatech-admin.webp', alt: 'Panel de administración de Pinatech en la sección de inventario, con stock disponible y reservado por producto', proporcion: '791 / 500' },
  ],
};

export const AULAQUEST = {
  sitio: 'https://aulaquest.marketplace-utn.tech/o/tup',
  periodo: 'Sep. – nov. 2026',
  intro: [
    'AulaQuest es una plataforma web gamificada para aprender programación, hecha como Trabajo Práctico Integrador en la UTN FRC. Cada curso es un mapa de desafíos con experiencia, monedas, vidas y ranking.',
    'Buscaba resolver dos problemas: sostener la motivación del alumno y, con la IA al alcance de todos, que el docente pueda ver cómo se llegó a una solución y no solo el resultado.',
  ],
  equipo:
    'Mi equipo, de 10 personas, hizo los desafíos prácticos: un microservicio en Spring Boot y una app de escritorio en Electron con un IDE en contenedores. El alumno programa en un entorno controlado, versiona con Git y recibe corrección automática; el docente revisa la evidencia del proceso. Ninguna señal sanciona por sí sola: la revisión siempre es humana.',
  datos: [
    { valor: '100+', texto: 'estudiantes en equipos' },
    { valor: '10+', texto: 'microservicios' },
    { valor: '181', texto: 'PRs míos integrados' },
    { valor: '250+', texto: 'PRs de otros revisados' },
  ],
  aportes: [
    {
      titulo: 'Evidencia del proceso',
      detalle: 'Fui el autor con más commits del módulo, en backend y frontend: ingesta de telemetría firmada, línea de tiempo de cada intento, similitud entre entregas y panel docente.',
    },
    {
      titulo: 'App de escritorio',
      detalle: 'Desarrollé la primera versión del agente que captura, firma y envía la telemetría, y trabajé en el asistente de IA del IDE.',
    },
    {
      titulo: 'Corrección automática',
      detalle: 'Rúbricas evaluadas con LLM, aprobación docente de los prompts, mínimos obligatorios y reevaluación de las entregas cuando se edita un desafío.',
    },
    {
      titulo: 'IA responsable',
      detalle: 'Trabajé en los cuatro niveles de asistencia (sin IA, tutor socrático, asistido y agente), integrando varios servicios, la app de escritorio y el front.',
    },
    {
      titulo: 'Colaboración',
      detalle: 'Integré PRs en 10 repositorios distintos y fui quien más commits aportó al backend de mi equipo.',
    },
  ],
  stack: ['Java 21', 'Spring Boot 4', 'Angular 22', 'PostgreSQL', 'Kafka', 'Electron', 'TypeScript', 'Flyway', 'Docker', 'JUnit', 'Testcontainers', 'Vitest', 'GitHub Actions'],
};

/** Los logos salen de datos/logos.ts según el nombre de cada tecnología. */
export const STACK = [
  { area: 'Backend', items: ['Java', 'Spring Boot', 'Spring Security', 'JPA / Hibernate', 'C#', '.NET'], fuertes: 2 },
  { area: 'Frontend', items: ['Angular', 'TypeScript', 'JavaScript', 'HTML', 'CSS'], fuertes: 2 },
  { area: 'Datos', items: ['PostgreSQL', 'SQL Server', 'MySQL', 'MongoDB'], fuertes: 1 },
  { area: 'Herramientas', items: ['Docker', 'Git', 'GitHub Actions', 'Postman', 'Linux'], fuertes: 2 },
];

export const FORMACION = {
  datos: [
    { valor: '2', texto: 'carreras en la UTN FRC' },
    { valor: '3', texto: 'años de Ingeniería cursados' },
    { valor: '2027', texto: 'egreso previsto' },
    { valor: 'B2', texto: 'nivel de inglés' },
  ],
  carreras: [
    {
      titulo: 'Tecnicatura Universitaria en Programación',
      periodo: 'Mar. 2025 – jul. 2027 (previsto)',
      actual: true,
      estado: 'En curso',
      detalle: 'Una carrera enfocada en desarrollar software: programación, diseño de bases de datos, estadística y trabajo en equipo con metodologías de desarrollo.',
      temas: ['Programación orientada a objetos', 'Programación en capas', 'Bases de datos y SQL', 'Modelos estadísticos'],
      hito: {
        periodo: 'Sep. – nov. 2026',
        titulo: 'Trabajo Práctico Integrador: AulaQuest',
        detalle: 'Plataforma gamificada hecha por más de 100 estudiantes con microservicios. Trabajé como full stack en el equipo de desafíos prácticos.',
      },
    },
    {
      titulo: 'Ingeniería en Sistemas de Información',
      periodo: '2022 – 2024',
      actual: false,
      estado: '3 años cursados',
      detalle: 'Me dio la base de análisis y diseño: relevar requerimientos, modelar sistemas con UML y diseñar bases de datos antes de escribir código.',
      temas: ['Análisis de requerimientos', 'UML', 'Diseño de bases de datos', 'Metodologías ágiles'],
      hito: null,
    },
  ],
  autodidacta:
    'Lo que la facultad no cubre lo aprendo construyendo. Con Pinatech, mi e-commerce en producción, aprendí seguridad, integraciones con servicios de terceros y a desplegar y operar una aplicación real.',
  autodidactaTemas: ['Spring Security y JWT', 'Integración con Mercado Pago', 'Docker', 'CI con GitHub Actions', 'Trabajo con agentes de IA'],
  idiomas: [
    { nombre: 'Español', nivel: 'Nativo' },
    { nombre: 'Inglés', nivel: 'B2' },
  ],
};
