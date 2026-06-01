# Acciones de Mantenimiento Preventivo — Accesibilidad (TFG)

Este documento complementa el [informe de correcciones](file:///c:/Users/mmora/Documents/UPM/TFG/equalinf-accessibility/informe_accesibilidad.md) y propone, para cada error detectado, la **acción de mantenimiento preventiva** correspondiente: la práctica o pauta que debe adoptarse para evitar que el error se produzca, tanto en la fase inicial de desarrollo como en la evolución y mantenimiento continuado de la aplicación.

---

## 1. Raíz y Estructura Global del Documento

### 1.1 Idioma de la Página
**Criterio WCAG:** 3.1.1 — Language of Page

**Acción de mantenimiento:**
El atributo `lang` del elemento `<html>` debe establecerse de forma coherente con el idioma del contenido de la interfaz. Herramientas de generación e inicialización automática de proyectos como `create-react-app` generan la plantilla `index.html` con `lang="en"` por defecto, y este valor tiende a pasar desapercibido durante todo el ciclo de desarrollo si no se revisa de forma explícita. Para evitar este error, la verificación del atributo `lang` debe incorporarse como un paso obligatorio en la configuración inicial del proyecto y revisarse siempre que se añada soporte para un nuevo idioma o se modifique la plantilla HTML base.

---

### 1.2 Título Dinámico de la Página
**Criterio WCAG:** 2.4.2 — Page Titled

**Acción de mantenimiento:**
En una aplicación de página única (SPA), las transiciones entre vistas no provocan recarga del documento, por lo que el navegador no actualiza automáticamente el contenido de la etiqueta `<title>`. Para evitar este problema, se debe diseñar desde la arquitectura inicial un componente envoltorio centralizado (como el `PageTitleWrapper` implementado en la corrección) que intercepte el montaje de cada vista y actualice el título del documento mediante `document.title` para reflejar la vista activa. Este mecanismo debe formar parte del diseño arquitectónico de la aplicación desde el primer momento. Cada vez que se añada una nueva vista o ruta a la aplicación, debe verificarse que incluye la definición de su título correspondiente dentro de este sistema centralizado.

---

### 1.3 Región Principal de la Página (Landmark Main)
**Criterio WCAG:** 1.3.1 — Info and Relationships / 2.4.1 — Bypass Blocks

**Acción de mantenimiento:**
Desde la fase de diseño de la aplicación, se debe planificar qué *landmarks* semánticos va a necesitar el documento (`<header>`, `<nav>`, `<main>`, `<footer>`) y definirlos como parte del esqueleto del *layout* base, antes de desarrollar cualquier componente de contenido. Cuando se utilizan bibliotecas de componentes como Material-UI, donde los elementos se renderizan por defecto como `<div>`, es necesario ser consciente de esta limitación y asignar explícitamente la propiedad `component` al elemento HTML semántico adecuado, como se hizo en la corrección al configurar `component="main"` en el contenedor global de Material-UI. A medida que la aplicación evoluciona, cada vez que se incorporen componentes que por su naturaleza pertenezcan a un tipo determinado de *landmark* (por ejemplo, un grupo de enlaces de navegación que requiere un `<nav>`, o un bloque de contenido central que requiere un `<main>`), se debe verificar que el *landmark* correspondiente existe y, si no es así, crearlo.

---

## 2. Navegación y Enlaces

### 2.1 Landmark de la Barra de Navegación
**Criterio WCAG:** 1.3.1 — Info and Relationships

**Acción de mantenimiento:**
Toda colección de enlaces de navegación debe encapsularse dentro de un elemento semántico `<nav>` (o su equivalente ARIA, `role="navigation"`), acompañado de un `aria-label` descriptivo que identifique la región. Esta práctica debe aplicarse independientemente de que el contenedor visual ya sea un *landmark* de otro tipo (como un `<header>` / banner), ya que la presencia de un banner no implica la existencia de una región de navegación. Al añadir nuevas barras de navegación, menús secundarios o *breadcrumbs*, cada uno de ellos debe contar con su propio `<nav>` diferenciado mediante un `aria-label` único.

---

### 2.2 Agrupación Menú de Inicio "eQualINF"
**Criterios WCAG:** 1.3.1, 2.4.4, 4.1.2, 2.1.1

**Acción de mantenimiento:**
Se debe seleccionar siempre el elemento HTML nativo cuya semántica coincida con la función real del componente. Si un bloque visual (como un logo junto a un texto) actúa como enlace de navegación, debe construirse como un `<a>` (o `<Link>` en React Router) desde el primer momento, como se realizó en la corrección al unificar el logo y el texto dentro de un `<Link>` semántico con `aria-label` descriptivo, en lugar de simular interactividad con eventos `onClick` sobre contenedores genéricos (`<div>`, `<Box>`). Un enlace nativo proporciona de forma inherente la accesibilidad por teclado, el rol semántico correcto y la comunicación del propósito a las tecnologías de asistencia, resolviendo simultáneamente múltiples criterios WCAG. La regla general que debe guiar cualquier implementación presente y futura es: nunca usar un `<div>` con `onClick` cuando existe un elemento nativo que cumple esa función (`<a>` para navegación, `<button>` para acciones).

---

### 2.3 Imagen Decorativa del Logo
**Criterio WCAG:** 1.1.1 — Non-text Content

**Acción de mantenimiento:**
Cada imagen debe clasificarse al momento de insertarla en la interfaz como **informativa** o **decorativa**. Si la imagen no aporta información que no esté ya disponible por otro medio (como el texto del enlace que la contiene), debe marcarse explícitamente como decorativa mediante `alt=""`. Deben evitarse textos alternativos genéricos como `alt="Mi Logo"` o `alt="imagen"`, ya que generan ruido innecesario en los lectores de pantalla sin aportar contenido útil. Esta clasificación debe realizarse como parte del proceso de implementación de cualquier componente que incluya imágenes, y revisarse cuando se modifique el contexto circundante de la imagen (por ejemplo, si se elimina el texto que antes la describía).

---

### 2.4 Falsa Interactividad en Botón "Autoría"
**Criterios WCAG:** 1.3.1, 4.1.2, 1.4.1

**Acción de mantenimiento:**
Se debe distinguir siempre entre **acciones** y **navegación** al seleccionar el componente de interfaz. Un elemento que conduce al usuario a otra ruta o página debe ser un enlace (`<a>` / `<Link>`), no un botón (`<button>`), como se realizó en la corrección al sustituir el `<Button>` original por un `<Link>` semántico de React Router. Esta distinción debe estar establecida de forma clara y metódica: `<button>` para ejecutar acciones (enviar formulario, abrir modal, eliminar registro) y `<a>` / `<Link>` para navegar a otra vista o recurso. Al crear nuevos elementos interactivos, la primera decisión de implementación debe ser determinar si el elemento navega o acciona, y elegir el componente correspondiente en consecuencia. En cuanto a la identificación visual, en este caso concreto el enlace "Autoría" podría haberse dejado sin subrayar, dado que se encuentra aislado en el pie de página y no existe riesgo real de confundirlo con texto normal. Sin embargo, se consideró buena práctica aplicar un subrayado permanente (`underline="always"`) tanto por si en el futuro se añadiesen otros textos o enlaces cercanos que pudieran generar confusión, como por reforzar la convención visual universalmente asociada a los enlaces. 

---

## 3. Tipografía y Estructura de Texto

### 3.1 Jerarquía en Texto del Menú de Inicio ("eQualINF")
**Criterio WCAG:** 1.3.1 — Info and Relationships

**Acción de mantenimiento:**
Al utilizar bibliotecas de componentes como Material-UI, se debe ser consciente de que las variantes de diseño (`variant`) controlan tanto el estilo visual como el elemento HTML renderizado. Cuando se necesita aplicar un estilo visual de encabezado (por ejemplo, `variant="h6"`) a un texto que no es semánticamente un encabezado, se debe usar la propiedad `component` para forzar el elemento HTML adecuado, como se hizo en la corrección al configurar `component="span"` en el título "eQualINF" de la barra de navegación. El aspecto visual y la semántica HTML son dos decisiones independientes que deben tomarse de forma consciente y separada en cada uso de `<Typography>`. Programar correctamente esta distinción desde el primer momento en que se crea el componente evita la acumulación de encabezados espurios en el documento. Esta práctica debe aplicarse tanto al crear nuevos componentes de texto como al reutilizar componentes existentes en contextos diferentes, donde la semántica requerida puede no coincidir con la del uso original.

---

### 3.2 Jerarquía en Texto del Footer
**Criterio WCAG:** 1.3.1 — Info and Relationships

**Acción de mantenimiento:**
En Material-UI, ciertas variantes tipográficas como `subtitle1` o `subtitle2` renderizan por defecto etiquetas de encabezado (`<h6>`), lo que puede pasar desapercibido. Para evitar este error, es necesario conocer el mapeo entre las variantes de Material-UI y los elementos HTML que generan, y asignar explícitamente la propiedad `component` correcta desde el momento en que se programa el componente, como se hizo en la corrección al configurar `component="p"` en los textos del pie de página. Asignar correctamente esta propiedad desde la creación del componente es más eficaz que depender de revisiones posteriores del DOM, ya que previene el error en su origen en lugar de detectarlo una vez introducido. No obstante, una inspección periódica del DOM renderizado puede servir como red de seguridad complementaria para identificar casos que se hayan escapado.

---

### 3.3 Espaciado en Textos
**Criterio WCAG:** 1.4.12 — Text Spacing (Falso positivo)

**Acción de mantenimiento:**
Aunque este caso concreto resultó ser un falso positivo de la herramienta de análisis automatizado, la acción preventiva aplicable consiste en evitar el uso de la propiedad `noWrap` (o `white-space: nowrap`) en elementos de texto cuando no existe una necesidad justificada para ello, como ocurría con el título "eQualINF" en la barra de navegación, donde la propiedad se había incluido sin que existiera un motivo funcional que la requiriese. Eliminar esta restricción, como se hizo en la corrección, garantiza que el texto pueda fluir libremente en caso de redimensionamiento de la ventana o de aplicación de espaciados personalizados por parte del usuario. Como práctica general, tras ejecutar herramientas de análisis automatizado se deben verificar manualmente los resultados para descartar falsos positivos antes de invertir esfuerzo en su corrección, pero también documentar las decisiones de "no acción" para mantener la trazabilidad del análisis.

---

## 4. Campos de Entrada de Datos

### 4.1 Contraste del Borde en Campos de Formulario
**Criterio WCAG:** 1.4.11 — Non-text Contrast

**Acción de mantenimiento:**
Al configurar el tema visual de la aplicación, se deben validar los colores de los bordes de los campos de formulario para que cumplan el ratio mínimo de contraste de 3:1 frente al fondo adyacente. Las bibliotecas de componentes como Material-UI utilizan paletas de colores por defecto que no siempre superan este umbral para todas las partes de sus componentes. La personalización del tema global (`createTheme`) debe incluir desde el primer momento la definición explícita de los nuevos colores, en este caso el color del borde de los campos de entrada, tal y como se hizo en la sobrescritura del color del borde de `MuiOutlinedInput` a nivel global en el tema para corregir el contraste insuficiente. A continuación, se debe realizar la verificación del nuevo contraste con herramientas de medición dedicadas (como la utilizada a lo largo del desarrollo del proyecto: Accessible Insight for Windows, y para contraste mediante la pestaña Color contrast analyzer) y repetir el proceso siempre que se modifique la paleta de colores del tema o el color de fondo entorno a los componentes del sistema.

---

### 4.2 Contraste del Texto Placeholder en Campos de Formulario
**Criterio WCAG:** 1.4.3 — Contrast Minimum

**Acción de mantenimiento:**
La opacidad de los textos *placeholder* debe definirse como parte de la configuración del tema global del sistema de diseño. Los valores por defecto de las bibliotecas de componentes suelen aplicar una opacidad que genera un contraste insuficiente. Se debe establecer un valor de opacidad que garantice un ratio de al menos 4.5:1 para texto de tamaño normal, y aplicarlo de forma centralizada a todos los campos de entrada de datos, como se realizó en la corrección al sobrescribir la opacidad del pseudo-elemento `::placeholder` en `MuiInputBase` dentro del tema global. El contraste de los *placeholders* es un error frecuente porque visualmente se perciben como "tenues a propósito"; sin embargo, si transmiten información útil al usuario como restricciones de formato o instrucciones de uso, están sujetos al mismo requisito de contraste que cualquier otro texto. Esta verificación debe repetirse siempre que se modifique el fondo o la paleta de colores de los formularios.

---

### 4.3 Orden de Foco en Campo Contraseña
**Criterio WCAG:** 2.4.3 — Focus Order / 3.2.1 — On Focus

**Acción de mantenimiento:**
La directiva `autoFocus` debe utilizarse en un único campo por formulario como máximo, y ese campo debe ser el primero en el orden de lectura del documento. Esto se aseguró durante la corrección al retirar la directiva `autoFocus` redundante del campo de contraseña. El uso de múltiples `autoFocus` en la misma vista produce un comportamiento impredecible, ya que el navegador procesa las peticiones de foco en el orden de renderizado y la última sobrescribe a las anteriores. Al añadir nuevos campos o formularios a la aplicación, se debe verificar que no se ha introducido más de una propiedad de auto-enfoque en la misma vista y que la propiedad se aplica al primer campo en el orden de lectura del documento.

---

## 5. Botones de Acción

### 5.1 Botón "Iniciar Sesión": Contraste insuficiente en estados interactivos
**Criterio WCAG:** 1.4.11 — Non-text Contrast

**Acción de mantenimiento:**
Al diseñar la paleta de colores del sistema, y por consiguiente la de sus componentes y elementos interactivos, se deben definir no solo los colores base, sino también los colores de todos sus estados (`:hover`, `:focus`, `:active`), validando en cada caso que el ratio de contraste con el fondo adyacente supera 3:1. Estos estados deben formar parte del sistema de diseño documentado y no quedar sin revisar a pesar de ser los valores por defecto de la librería. Adicionalmente, el indicador de foco debe ser claramente visible y persistente, como se realizó en la corrección al desactivar el efecto *ripple* (`disableFocusRipple: true`) y sustituirlo por un `outline` sólido de alto contraste definido globalmente en el tema. Las animaciones transitorias como el efecto *ripple* de Material-UI no constituyen un indicador de foco suficiente por sí solas. Una vez definida la paleta de colores y sus estados interactivos en el tema global (por ejemplo, los estilos de `containedPrimary` en `MuiButton`), al crear nuevos botones se debe utilizar la referencia a la variante de color correspondiente mediante la propiedad `color` del componente (como `color="primary"` para acciones principales o `color="error"` para acciones destructivas), de modo que el botón herede automáticamente todos los estilos de contraste configurados en el tema sin necesidad de definirlos manualmente. Al modificar la paleta de colores de la aplicación, se deben revalidar los ratios de contraste de todos los estados interactivos.

---

### 5.2 Botón "Iniciar Sesión": Adaptación a Alto Contraste
**Criterios WCAG:** 1.4.11, 1.4.1, 1.3.1

**Acción de mantenimiento:**
Desde el inicio del desarrollo, se debe comprobar el comportamiento de los componentes interactivos en los modos de alto contraste del sistema operativo (`@media (forced-colors: active)`). En estos modos, el navegador reemplaza los colores de fondo por los colores del sistema, lo que provoca que los botones con fondo coloreado (`contained`) pierdan su silueta y resulten indistinguibles del resto de la interfaz. Para corregir este problema, como se hizo en la corrección, se debe añadir en el tema global una regla `@media (forced-colors: active)` que fuerce un borde visible en estos botones utilizando un color dinámico del sistema, en este caso `border: 1px solid ButtonText`. El valor `ButtonText` es una palabra clave CSS que el sistema operativo resuelve automáticamente con el color de alto contraste asignado al texto de los botones, garantizando así que el borde siempre mantenga suficiente contraste sin depender de un color manual que podría fallar. CSS define una categoría de colores dinámicos del sistema (como `ButtonText`, entre otros) diseñados específicamente para adaptarse a estos modos, y son los únicos que deben emplearse dentro de las reglas de alto contraste. Esta verificación debe realizarse tanto al crear nuevos componentes interactivos como al modificar los existentes.

---

### 5.3 Botones con Iconos: Contraste insuficiente en estados interactivos
**Criterio WCAG:** 1.4.11 — Non-text Contrast

**Acción de mantenimiento:**
Los botones con iconos (`IconButton`) deben recibir las mismas pautas de contraste en estados interactivos que los botones estándar. Dado que los botones con iconos suelen tener menor superficie visual que los botones con texto, su área interactiva y sus cambios de estado deben ser aún más perceptibles. La configuración de colores para los estados `:hover`, `:focus` y `:active` debe centralizarse en el tema global junto con la de los demás componentes interactivos, como se realizó en la corrección al definir los estilos de `MuiIconButton` de forma análoga a los de `MuiButton` en el tema de la aplicación, diferenciando las variantes por tipo de acción (`colorPrimary` para acciones principales, `colorError` para acciones destructivas como borrado). Al crear nuevos botones con iconos, se debe utilizar la propiedad `color` del componente (como `color="primary"` o `color="error"`) para que el botón herede automáticamente la paleta de estados interactivos definida en el tema. De esta manera, se garantiza la coherencia de contraste en toda la aplicación sin necesidad de configurar estilos individuales en cada componente.

---

### 5.4 Botón Mostrar/Ocultar Contraseña: Ausencia de `aria-pressed`
**Criterio WCAG:** 4.1.2 — Name, Role, Value

**Acción de mantenimiento:**
Todo botón que funcione como un **interruptor** (*toggle*), es decir, que alterne entre dos estados, debe incluir el atributo `aria-pressed` con un valor dinámico (`true`/`false`) vinculado al estado actual del componente, como se realizó en la corrección al añadir `aria-pressed={showPassword}` en el botón de mostrar/ocultar contraseña. Este atributo debe considerarse parte integral de la implementación de cualquier botón de alternancia desde su creación. El criterio que debe guiar el desarrollo es el siguiente: si un botón cambia de estado al pulsarlo (mostrar/ocultar, activar/desactivar, expandir/colapsar), necesita un atributo ARIA de estado (`aria-pressed`, `aria-expanded`, `aria-checked`, etc.) que comunique ese estado a las tecnologías de asistencia. Al crear nuevos controles de este tipo, la inclusión del atributo ARIA correspondiente debe ser un paso obligatorio del proceso de implementación.

---

### 5.5 Botón Mostrar/Ocultar Contraseña: Etiquetado en inglés
**Criterios WCAG:** 3.1.1, 4.1.2

**Acción de mantenimiento:**
Las etiquetas accesibles (`aria-label`, `aria-labelledby`, `alt`) deben redactarse siempre en el mismo idioma que la interfaz del usuario, y deben actualizarse dinámicamente cuando el estado del componente cambia. Para botones de alternancia, la etiqueta debe reflejar la acción que realizará el botón al cambiar de estado, como se realiza en la corrección al sustituir el texto estático en inglés por una condición ternaria en español (`showPassword ? "Ocultar contraseña" : "Mostrar contraseña"`). Se deben evitar los textos genéricos en inglés procedentes de la documentación o de los ejemplos de código de la librería de componentes (como "toggle password visibility") sin adaptarlos al idioma y contexto de la aplicación. Al añadir nuevos componentes interactivos con etiquetas ARIA, la redacción en el idioma de la interfaz y la actualización dinámica del texto deben verificarse como parte del proceso de implementación.

---

## 6. Mensajes de Estado y Validación

### 6.1 Notificación de error en autenticación general
**Criterio WCAG:** 4.1.3 — Status Messages

**Acción de mantenimiento:**
Todo mensaje de estado que aparezca dinámicamente en la interfaz sin recarga de página (errores de formulario, confirmaciones, advertencias) debe implementarse como una **región viva ARIA**, como se realizó en la corrección al configurar el contenedor con `aria-live="assertive"` y el mensaje con `role="alert"`. Para errores críticos se debe usar `aria-live="assertive"` y `role="alert"`, mientras que para mensajes informativos o confirmaciones son más apropiados `aria-live="polite"` y `role="status"`. Este patrón debe documentarse como parte del sistema de diseño y aplicarse de forma consistente a todos los mensajes de control dinámicos de la aplicación. Al implementar nuevas funcionalidades que generen mensajes de retroalimentación al usuario (validaciones, confirmaciones de operaciones, notificaciones de error), la inclusión de los atributos de región viva debe ser un paso estándar del proceso de desarrollo.

---

### 6.2 Notificación de errores en campos individuales
**Criterio WCAG:** 4.1.3 — Status Messages

**Acción de mantenimiento:**
Los mensajes de error de validación de campos individuales deben implementar el mismo patrón de regiones vivas descrito en el punto 6.1. En Material-UI, esto requiere propagar los atributos ARIA al subcomponente `formHelperText` a través de la propiedad `slotProps`, como se realizó en la corrección al inyectar `aria-live: 'assertive'` y `role: 'alert'` en los campos de usuario y contraseña. Para evitar la replicación del error al crear nuevos formularios, esta configuración debe encapsularse idealmente en un componente reutilizable de campo de formulario que aplique automáticamente los atributos de accesibilidad a todos los mensajes de ayuda y error, eliminando la dependencia de que cada desarrollador recuerde incluirlos manualmente en cada campo individual.

---

### 6.3 Gestión del foco tras errores de validación
**Criterio WCAG:** 2.4.3 — Focus Order

**Acción de mantenimiento:**
La lógica de validación de formularios debe incluir desde su diseño inicial un mecanismo de gestión activa del foco que desplace automáticamente al usuario al primer campo con error tras su detección, como se realizó en la corrección al introducir la variable de control `firstInvalid` que registra el primer campo que no supera la validación y ejecuta `.focus()` sobre él al finalizar las comprobaciones durante el envío del formulario. Este comportamiento debe ser una funcionalidad estándar del servicio de validación, no un añadido posterior, y debe aplicarse a todos los formularios de la aplicación o controles que impliquen validaciones de campos. Al crear nuevos formularios o modificar las reglas de validación de los existentes, se debe verificar que el mecanismo de gestión de foco sigue funcionando correctamente y que el foco se desplaza al campo adecuado.

---

## 7. Diseño Estructural y Formularios

### 7.1 Reflow desbordado con Zoom 400%
**Criterio WCAG:** 1.4.10 — Reflow

**Acción de mantenimiento:**
Los contenedores de contenido no deben utilizar nunca anchos fijos absolutos (como `width: 640px`). Se deben emplear unidades relativas y propiedades de diseño responsivo, como se realizó en la corrección al sustituir el ancho fijo por `width: 100%` combinado con `maxWidth` y *breakpoints* responsivos en el componente `ResponsiveCardBase`. La prueba de *reflow* al 400% de zoom (equivalente a una resolución de 320px CSS de ancho) debe incluirse como parte del proceso de verificación de cada componente de *layout*. Al crear nuevos contenedores, tarjetas o componentes estructurales, se debe verificar que su ancho se define mediante valores relativos y que el contenido fluye correctamente sin generar desplazamiento horizontal a cualquier nivel de ampliación.

---

## Resumen de Pautas Transversales

Las acciones de mantenimiento anteriores pueden condensarse en un conjunto de pautas transversales aplicables a cualquier proyecto web:

| Categoría | Acción de mantenimiento |
|------|-----------------|
| **Idioma** | El idioma declarado en el documento HTML debe corresponderse con el idioma real del contenido. Dado que muchas plantillas generadas automáticamente asumen inglés por defecto, se debe comprobar y cambiar el idioma del documento HTML para que coincida con el idioma del contenido. Esta verificación debe formar parte de los primeros pasos de configuración de cualquier proyecto y revisarse ante cambios en la plantilla base. |
| **Landmarks** | La distribución de regiones semánticas de la aplicación debe concebirse desde el diseño del *layout* inicial. En librerias como Material UI, donde los componentes de interfaz no generan elementos semánticos de forma nativa, es responsabilidad del desarrollador forzar el elemento HTML que define cada región. Conforme la aplicación crece, toda nueva agrupación funcional de componentes debe evaluarse en relación con los *landmarks* existentes o, en su defecto, llevar a la creación de uno nuevo. |
| **Títulos de página** | Las aplicaciones que gestionan la navegación del lado del cliente no actualizan el título del documento de forma dinámica. Este problema debe resolverse desde la arquitectura mediante un mecanismo centralizado que vincule cada vista con su título descriptivo, y debe verificarse y ampliarse cada vez que se implemente una nueva vista o ruta en el sistema. |
| **Enlaces vs Botones** | La elección entre un enlace y un botón debe responder exclusivamente a la función que cumple el elemento: navegación o acción. Recurrir a contenedores genéricos con manejadores de eventos para simular interactividad introduce barreras de teclado, semántica incorrecta y ausencia de información para las tecnologías de asistencia. Los enlaces, además, deben distinguirse visualmente del texto circundante mediante un indicador que no dependa exclusivamente del color. |
| **Imágenes** | Toda imagen incorporada a la interfaz requiere una decisión explícita sobre su naturaleza: si es informativa, su texto alternativo debe describir su contenido; si es decorativa o redundante con el texto que la acompaña, debe marcarse como tal para que los lectores de pantalla la ignoren. Esta clasificación debe reevaluarse cuando cambie el contexto visual o textual que rodea a la imagen. |
| **Contraste** | Los ratios de contraste de todos los elementos no textuales (bordes, estados interactivos) y textuales (incluyendo los *placeholders*) deben verificarse al construir el sistema de diseño, no al finalizar el desarrollo. La definición centralizada de los colores y sus variantes de estado en el tema global permite que cada nuevo componente herede automáticamente una paleta accesible al referenciar la variante correspondiente, evitando la configuración manual repetitiva y sus potenciales malfuncionamientos. |
| **Alto contraste** | Los modos de alto contraste del sistema operativo anulan los colores de fondo definidos por la aplicación, lo que puede hacer desaparecer la silueta de ciertos componentes. Por ello, es necesario evaluar la casuística de cada elemento interactivo bajo estas condiciones específicas de visualización y, en caso de ser necesario, incluir en el tema global reglas que restauren su identificación visual mediante colores dinámicos del sistema, que son los únicos que este modo respeta. |
| **Foco** | El indicador visual de foco debe ser estático, de alto contraste y libre de animaciones visualmente disruptivas. Además, se debe verificar que sea perfectamente perceptible en todo momento y que no quede parcial o totalmente oculto por límites de contenedores o desbordamientos. Por otro lado, el comportamiento del foco inicial de cada vista debe ser determinista: cuando se utilicen directivas de auto-enfoque, debe existir una única por vista y debe apuntar al primer elemento en el orden lógico del documento. |
| **Estados ARIA** | Todo componente interactivo que alterne entre diferentes estados o comportamientos (como activar/desactivar, expandir/colapsar o mostrar/ocultar contenido) debe comunicar programáticamente su estado actual a las tecnologías de asistencia. Esto se consigue mediante el uso de atributos ARIA de estado apropiados (como `aria-pressed`, `aria-expanded` o `aria-checked`), vinculados dinámicamente al valor lógico que controla el componente. Su omisión impide que los usuarios de lectores de pantalla conozcan la situación real del elemento (por ejemplo, si está presionado, desplegado o seleccionado). |
| **Etiquetas** | Todo elemento interactivo requiere una etiqueta accesible que describa su función o acción, especialmente cuando carece de texto visible (como los botones con iconos). Para estos casos, es indispensable proveer una etiqueta alternativa para no generar una barrera crítica de acceso. Asimismo, estas etiquetas deben estar redactadas en el idioma de la interfaz y adaptadas a su contexto real, evitando trasladar de forma literal textos genéricos de la documentación o ejemplos de librerías, lo cual genera mensajes incomprensibles o mal traducidos. |
| **Semántica de encabezados** | Las bibliotecas de componentes de interfaz pueden generar elementos de encabezado HTML (`<h1>`–`<h6>`) como efecto secundario de aplicar una variante tipográfica con fines exclusivamente visuales. Por ello, el desarrollador debe separar la decisión de estilo de la decisión semántica; esto se consigue forzando el elemento HTML adecuado (por ejemplo, mediante la propiedad `component` en Material-UI) para asegurar que la estructura final en el DOM responda a un orden lógico y jerárquico de encabezados, independientemente de la apariencia visual elegida. |
| **Redimensionado** | Los contenedores de contenido deben dimensionarse con unidades relativas y límites flexibles que permitan al contenido redistribuirse (*reflow*) ante cualquier nivel de ampliación. La utilización de anchos fijos absolutos impide esta redistribución y obliga al usuario a recurrir al desplazamiento horizontal, lo que constituye una barrera de acceso que debe prevenirse desde la fase de diseño. |
| **Gestión de errores** | Los mensajes de error generados dinámicamente deben anunciarse de forma automática a las tecnologías de asistencia mediante regiones vivas, sin depender de que el usuario los localice visualmente. Complementariamente, la lógica de validación debe gestionar activamente la posición del foco, desplazándolo al origen del primer error detectado, proporcionando así un punto de partida claro para su corrección. |
