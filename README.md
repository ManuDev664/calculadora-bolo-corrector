# Calculadora de bolo corrector

Aplicación web que calcula el bolo corrector de insulina para personas con diabetes tipo 1. Se introducen la glucemia actual, la glucemia objetivo y el factor de sensibilidad (FS), y la calculadora devuelve las unidades de insulina (UI) necesarias para volver al objetivo. Funciona en móvil, tableta y ordenador.

> Esta herramienta no sustituye a tu equipo médico. Comprueba siempre el resultado antes de ponerte la dosis.

## Características

* Calcula el bolo corrector con la fórmula `(glucemia actual − glucemia objetivo) ÷ FS`.
* Admite mg/dL y mmol/L, y convierte tus datos al cambiar de unidad.
* Redondea la dosis a 0,1, 0,5 o 1 UI, según tu pluma o tu bomba.
* Muestra la cuenta completa debajo del resultado.
* Avisa si la glucemia está por debajo de 70 mg/dL (3,9 mmol/L), si la lectura no parece válida, si la dosis es alta o si conviene mirar las cetonas.
* Guarda la glucemia objetivo y el FS en el dispositivo, sin enviar nada a ningún servidor.
* Diseño responsive con modo claro y oscuro automático.

## Instalación

No requiere instalación. Solo necesita un navegador moderno y conexión a internet, porque Vue y Tailwind CSS se cargan desde un CDN.

1. Clona el repositorio:

   ```bash
   git clone https://github.com/ManuDev664/calculadora-bolo-corrector.git
   cd calculadora-bolo-corrector
   ```

2. Abre `index.html` en el navegador.

## Cómo utilizar

1. Escribe tu glucemia actual.
2. Escribe tu glucemia objetivo y tu factor de sensibilidad (FS). Te los da tu equipo médico.
3. Elige la unidad (mg/dL o mmol/L) y el redondeo.
4. Lee el bolo corrector en la tarjeta de resultado.

Ejemplo con glucemia actual 180 mg/dL, objetivo 110 mg/dL y FS 50 mg/dL por UI:

```text
(180 − 110) ÷ 50 = 1,4 UI → redondeado a 1,5 UI
```

## Estructura

```text
calculadora-bolo-corrector/
├── assets/
│   └── favicon.svg   # icono de la app
├── css/
│   └── styles.css    # colores, modo oscuro, animaciones y componentes
├── js/
│   └── app.js        # lógica de Vue: fórmula, conversión de unidades y avisos
├── index.html        # estructura y plantilla de Vue con clases de Tailwind
├── LICENSE
└── README.md
```

## Tecnologías utilizadas

* **HTML:** estructura de la página.
* **Tailwind CSS:** maquetación y diseño responsive, cargado por CDN.
* **CSS:** variables de color, modo oscuro y animaciones.
* **Vue 3:** lógica de la calculadora y reactividad de la interfaz.

## Publicar en GitHub Pages

1. Sube los archivos a la raíz del repositorio.
2. Entra en *Settings → Pages*.
3. Elige la rama `main` y la carpeta `/ (root)`, y guarda.

<!-- TODO: añadir aquí el enlace a la demo cuando GitHub Pages esté activo. -->

## Contribuciones

Si quieres contribuir, haz un fork del repositorio, realiza tus mejoras y envía un pull request con tus cambios.

## Contacto

* Autor: [ManuDev664](https://github.com/ManuDev664)

## Licencia

Este proyecto está bajo la Licencia MIT - vea el archivo [LICENSE](LICENSE) para más detalles.
