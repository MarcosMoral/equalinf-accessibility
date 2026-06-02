# Informe Exhaustivo de Correcciones de Accesibilidad por Componente (TFG)

Este informe documenta las modificaciones de accesibilidad agrupadas por la naturaleza del componente de interfaz, pero subdivididas exhaustivamente para aislar cada error específico detectado en las distintas instancias de la aplicación.

---

## 1. Raíz y Estructura Global del Documento (`html`, `title`, `main`)

### 1.1 Idioma de la Página
- **Componente Modificado:** Etiqueta `<html>`
- **Instancias / Ubicación:** Archivo raíz (`index.html`)
- **Error (WCAG 3.1.1 Language of Page):** El documento HTML estaba definido como `lang="en"` mientras que el contenido visible de la interfaz está en castellano. Esto provocaba que los lectores de pantalla utilizaran reglas de pronunciación incorrectas.
- **Enfoque y Resolución:** Al cambiar la etiqueta estática al español, cualquier tecnología de asistencia usará la fonética y reglas gramaticales del castellano.
```diff
 <!DOCTYPE html>
-<html lang="en">
+<html lang="es">
   <head>
```

### 1.2 Título Dinámico de la Página
- **Componente Modificado:** Etiqueta `<title>` mediante useEffect
- **Instancias / Ubicación:** Componente envoltorio en todas las rutas (`App.js` y componentes contenedores)
- **Error (WCAG 2.4.2 Page Titled):** El título de la página era siempre estático ("eQualINF"). En una aplicación React, navegar no recarga el título, lo que desorienta a los usuarios ciegos al cambiar de vista.
- **Enfoque y Resolución:** Se implementó `PageTitleWrapper` para interceptar el montaje de cada vista e inyectar por JavaScript el nombre contextual de la página (ej. "Iniciar Sesión - eQualINF").
```diff
+const PageTitleWrapper = ({ title, children }) => {
+  React.useEffect(() => {
+    document.title = title ? `${title} - eQualINF` : "eQualINF";
+  }, [title]);
+  return <>{children}</>;
+};
```

### 1.3 Región Principal de la Página (Landmark Main)
- **Componente Modificado:** Contenedor global de Material-UI (`<Box>`)
- **Instancias / Ubicación:** Layout base envolviendo todas las vistas (`App.js`).
- **Error (WCAG 1.3.1 Info and Relationships / WCAG 2.4.1 Bypass Blocks):** La aplicación carecía de una región `<main>`, por lo que los usuarios de teclado no tenían un ancla para saltar la navegación y acceder al contenido central.
- **Enfoque y Resolución:** Se configuró la propiedad `component="main"` en el contenedor global de Material-UI, transformándolo de un `<div>` genérico a una región `<main>` semántica para que sea reconocido directamente por las tecnologías de asistencia. 
Al existir ya el landmark `<main>`, la obligación estricta de un medio para "saltar al contenido principal" (WCAG 2.4.1 Bypass Blocks) queda solventada.
```diff
- <Box sx={{ flexGrow: 1, backgroundColor: '#ebf5fb', py: 8, width: '100%' }}>
+ <Box
+   component="main"
+   sx={{ flexGrow: 1, backgroundColor: '#ebf5fb', py: 8, width: '100%' }}
+ >
```

---

## 2. Navegación y Enlaces (`nav`, `Link`)

### 2.1 Landmark de la Barra de Navegación
- **Componente Modificado:** Contenedor interior del Banner superior.
- **Instancias / Ubicación:** Barra de Navegación Global (`Navbar.jsx`).
- **Error (WCAG 1.3.1 Info and Relationships):** Landmark erróneo. El área superior era un Landmark "Banner", pero actuaba como contenedor directo de los enlaces sin un hito explícito de navegación.
- **Enfoque y Resolución:** Se encapsuló la sección de botones de navegación en un contenedor semántico `<nav>` para definir correctamente la región de navegación principal dentro del banner de la aplicación.
```diff
- <Box sx={{ flexGrow: 1, display: 'flex', alignItems: 'center' }}>
+ <Box component="nav" aria-label="Navegación principal" sx={{ display: 'flex', alignItems: 'center', flexGrow: 1 }}>
```

### 2.2 Agrupación Menú de Inicio "eQualINF"
- **Componente Modificado:** Contenedor del logotipo y marca.
- **Instancias / Ubicación:** Esquina superior izquierda en la cabecera (`Navbar.jsx`).
- **Errores Detectados:** 
  - **WCAG 1.3.1 Info and Relationships**
  - **WCAG 2.4.4 Link Purpose In Context**
  - **WCAG 4.1.2 Name, Role, Value**
  - **WCAG 2.1.1 Keyboard**
  - *Explicación:* Todo el bloque debía ser un único elemento interactivo, pero estaba construido de forma artificial (`<Box onClick>`) con botones anidados.
- **Enfoque y Resolución:** Se unificó el logo y el texto dentro de un `<Link>` semántico puro, eliminando eventos de JavaScript forzados y añadiendo un `aria-label` descriptivo.
```diff
- <Box onClick={handleHomeClick} sx={{ display: 'flex', alignItems: 'center' }}>
-   <IconButton> <Box component="img" src={logo} alt="Mi Logo" /> </IconButton>
-   <Typography>eQualINF</Typography>
- </Box>
+ <Link
+   component={RouterLink}
+   to="/"
+   aria-label="Ir a la página de inicio"
+   underline="none"
+   sx={{ display: 'flex', alignItems: 'center' }}
+ >
+   <Box component="img" src={logo} alt="" />
+   <Typography component="span">eQualINF</Typography>
+ </Link>
```

### 2.3 Imagen Decorativa del Logo
- **Componente Modificado:** Elemento `<img>` (renderizado vía `<Box>`).
- **Instancias / Ubicación:** Imagen dentro de la agrupación Menú Inicio (`Navbar.jsx`).
- **Error (WCAG 1.1.1 Non-text Content):** Marcada con el texto "Mi Logo" generando redundancia al estar ya dentro de un enlace descrito.
- **Enfoque y Resolución:** Se vació el atributo para declararla puramente decorativa (ver el código de la corrección en el punto 2.2, `alt=""`).

### 2.4 Falsa Interactividad en Botón "Autoría"
- **Componente Modificado:** Elemento de navegación hacia créditos.
- **Instancias / Ubicación:** Pie de página / Footer (`Footer.jsx`).
- **Errores Detectados:**
  - **WCAG 1.3.1 Info and Relationships**
  - **WCAG 4.1.2 Name, Role, Value**
  - **WCAG 1.4.1 Use of Color**
  - *Explicación:* El elemento era estructuralmente un `<Button>` (acción) en vez de un enlace `<Link>` (navegación), rompiendo la semántica estructural y la relación del elemento con su función real, además de depender exclusivamente del color para ser identificado.
- **Enfoque y Resolución:** Se sustituyó por `<Link>` restaurando su rol de navegación, y se forzó un subrayado permanente para su identificación visual como enlace.
```diff
- <Button href="/authorship"> Autoría </Button>
+ <Link component={RouterLink} to="/authorship" underline="always"> Autoría </Link>
```

---

## 3. Tipografía y Estructura de Texto (`Typography`)

### 3.1 Jerarquía en Texto del Menú de Inicio ("eQualINF")
- **Componente Modificado:** Título "eQualINF" en el botón del menú de inicio.
- **Instancias / Ubicación:** Barra de Navegación superior (`Navbar.jsx`).
- **Error (WCAG 1.3.1 Info and Relationships):** Renderizaba una etiqueta `<h6>` por motivos estéticos de diseño, rompiendo el índice secuencial de encabezados.
- **Enfoque y Resolución:** Se configuró la propiedad `component="span"` en el componente `<Typography>` de Material-UI. Esto indica al navegador que debe renderizar un elemento `<span>` en lugar del encabezado `<h6>`, eliminando la falsa jerarquía de títulos del DOM pero conservando exactamente los mismos estilos visuales del diseño original.
```diff
 <Typography
   variant="h6"
-  noWrap
+  component="span"
 >
```

### 3.2 Jerarquía en Texto del Footer
- **Componente Modificado:** Textos del pie de página.
- **Instancias / Ubicación:** Pie de página global (`Footer.jsx`).
- **Error (WCAG 1.3.1 Info and Relationships):** Renderizaba una etiqueta de encabezado `<h6>` (debido a la variante por defecto `subtitle1`) por motivos estéticos de diseño, rompiendo la estructura semántica de encabezados.
- **Enfoque y Resolución:** Se configuró la propiedad `component="p"` en el componente `<Typography>` de Material-UI. Esto indica al navegador que debe renderizar un elemento de párrafo `<p>` en lugar del encabezado `<h6>` (generado por defecto por la variante `subtitle1`), eliminando la falsa jerarquía de títulos del DOM pero conservando exactamente los mismos estilos visuales del diseño original.
```diff
 <Typography
   variant="subtitle1"
+  component="p"
 >
```

### 3.3 Espaciado en Textos
- **Componente Modificado:** Propiedades de espaciado y flujo de texto.
- **Instancias / Ubicación:** Textos del formulario de inicio de sesión y Navbar (`LoginPage.jsx`, `Navbar.jsx`).
- **Error (WCAG 1.4.12 Text Spacing - Falso Positivo):** Un elevado volumen de errores bajo este criterio fueron detectados usando la herramienta *Accessibility Insights for Web*. No obstante, tras una inspección y prueba manuales, se observó que la interfaz se adaptaba correctamente y que no existía ningún problema real de legibilidad, solapamiento o recorte de texto. El único punto de riesgo puramente teórico era la directiva `noWrap` en el caso del título "eQualINF", aunque esta no causaba desbordamiento visible en la práctica.
- **Enfoque y Resolución:** Al confirmarse que no existía ninguna barrera de accesibilidad real que subsanar, se optó por una acción preventiva. Se eliminó la propiedad `noWrap` del componente de texto señalado (como se detalla en el código del apartado 3.1) con el propósito de asegurar un correcto flujo de texto en caso de redimensionamiento.

---

## 4. Campos de Entrada de Datos (`TextField` / `InputBase`)

### 4.1 Contraste del Borde en Campos de Formulario
- **Componente Modificado:** Borde `notchedOutline` de los campos de texto.
- **Instancias / Ubicación:** Campos de texto del formulario de la pantalla Inicio de Sesión. El campo Usuario y el campo Contraseña (modificado globalmente a través de `App.js`).
- **Error (WCAG 1.4.11 Non-text Contrast):** Borde gris de los campos de texto en estado por defecto presenta un contraste por debajo del mínimo (1.74:1).
- **Enfoque y Resolución:** Se incrementó globalmente la intensidad del color del borde para todos los campos de texto (`TextField`) de la aplicación mediante la modificación del componente `MuiOutlinedInput` en el fichero `App.js`. Esto garantiza que los bordes de los campos de texto superen el contraste mínimo requerido (3:1) y que el cambio se refleje en todos los componentes de tipo textfield del sistema.
```diff
 MuiOutlinedInput: {
   styleOverrides: {
     root: {
+      "& .MuiOutlinedInput-notchedOutline": {
+        borderColor: "#767676",
+      },
```

### 4.2 Contraste del Texto Placeholder en Campos de Formulario
- **Componente Modificado:** Texto informativo interno (Placeholder) de los input.
- **Instancias / Ubicación:** Campos de texto del formulario de la pantalla Inicio de Sesión. Configurado globalmente en `App.js`. Detectado en el campo Usuario.
- **Error (WCAG 1.4.3 Contrast Minimum):** El texto del placeholder era demasiado traslúcido (2.55:1 frente al fondo).
- **Enfoque y Resolución:** Se incrementó globalmente la opacidad del placeholder para todos los campos de entrada de texto de la aplicación (`MuiInputBase` en `App.js`), subiendo la opacidad de 42% al 62% garantizando que los textos informativos internos cumplan con el ratio de contraste exigido (4.5:1) de forma consistente en todo el sistema.
```diff
 MuiInputBase: {
   styleOverrides: {
     input: {
+      "&::placeholder": {
+        opacity: 0.62,
+      },
```

### 4.3 Orden de Foco en Campo Contraseña
- **Componente Modificado:** Propiedad de auto-enfoque.
- **Instancias / Ubicación:** Campo Contraseña (`LoginPage.jsx`).
- **Error (WCAG 2.4.3 Focus Order / WCAG 3.2.1 On Focus):** Al abrir la página, el foco se situaba en el campo "Contraseña", ignorando el campo "Usuario" que se sitúa previamente en el documento. Este comportamiento errático se debía a un conflicto por exceso de peticiones de foco donde ambos campos del formulario solicitaban el foco de forma simultánea a través de la propiedad `autoFocus`. Al renderizar el documento secuencialmente, el navegador procesaba la petición del segundo campo ("Contraseña") en último lugar, sobrescribiendo la petición anterior del primer campo ("Usuario") y quedándosela por orden de lectura física.
- **Enfoque y Resolución:** Se retiró la directiva redundante `autoFocus` del campo de la contraseña. De esta manera, al eliminarse la duplicidad de peticiones de foco en conflicto, el foco se inicializa de forma única y natural en el campo "Usuario", respetando la secuencia de navegación lógica.
```diff
 <TextField
   id="password"
-  autoFocus
   required
 />
```

---

## 5. Botones de acción (`Button` / `IconButton`)

### 5.1 Botón "Iniciar Sesión": Contraste insuficiente en estados interactivos
- **Componente Modificado:** Estados interactivos de `MuiButton`.
- **Instancias / Ubicación:** Botón "Iniciar sesión" y botones de la aplicación (Tema global en `App.js`).
- **Error (WCAG 1.4.11 Non-text Contrast):** Al interactuar con los botones, los colores de fondo adoptados en sus estados de foco (`focus`), paso de cursor (`hover`) y activo (`active`) presentaban un contraste insuficiente contra el fondo blanco del formulario, cayendo por debajo del ratio mínimo requerido de 3:1. Esto impedía distinguir con claridad los límites visuales del botón y percibir su estado interactivo.
- **Enfoque y Resolución:** Se modificaron globalmente los estilos interactivos de todos los botones (`Button`) de la aplicación en el archivo de tema `App.js`. Se suprimieron las animaciones de teclado (`disableFocusRipple`) y se instauró un borde sólido `outline` y fondos con mayor contraste para los estados *hover*, *focus* y *active*, asegurando que siempre superen el ratio de 3:1.
```diff
 MuiButton: {
+  defaultProps: { disableFocusRipple: true },
   styleOverrides: {
     root: {
+      "&.Mui-focusVisible": { outline: "2px solid #1957d2", outlineOffset: "2px" },
     },
     containedPrimary: {
+      "&:hover, &.Mui-focusVisible": { backgroundColor: "#1565C0" },
+      "&:active": { backgroundColor: "#002BBB" }
     }
```

### 5.2 Botón "Iniciar Sesión": Adaptación a Alto Contraste
- **Componente Modificado:** Estilos del componente `MuiButton` (soporte para modo de alto contraste).
- **Instancias / Ubicación:** Botón "Iniciar sesión" y botones globales (`App.js`).
- **Errores Detectados:**
  - **WCAG 1.4.11 Non-text Contrast**
  - **WCAG 1.4.1 Use of Color**
  - **WCAG 1.3.1 Info and Relationships**
  - *Explicación:* En "Modos de Alto Contraste" del Sistema Operativo, el fondo del botón adquiría el mismo color de alto contraste que el resto de la interfaz, haciendo desaparecer la silueta del botón y dificultando su identificación como elemento interactivo.
- **Enfoque y Resolución:** Se aplicó una configuración global en `App.js` para los botones de la aplicación. Al activarse el modo de alto contraste del sistema operativo (`forced-colors: active`), se fuerza la renderización de un borde en torno al botón utilizando el color dinámico nativo del `ButtonText` (`border: 1px solid ButtonText`). Este color dinámico del `ButtonText` es el color del texto de los botones y tiene un alto contraste con el fondo establecido también por el sistema. Como el color del borde es el mismo que el del texto se garantiza superar el contraste requerido y se logra mantener la identificación visual del botón.
```diff
+      "@media (forced-colors: active)": {
+        border: "1px solid ButtonText",
+      }
```

### 5.3 Botones con Iconos: Contraste insuficiente en estados interactivos
- **Componente Modificado:** Estados Interactivos de `MuiIconButton`.
- **Instancias / Ubicación:** Botón "Mostrar contraseña" (icono) y globalmente botones con iconos (`IconButton`) en todo el sistema (`App.js`).
- **Error (WCAG 1.4.11 Non-text Contrast):** Al interactuar con los botones con iconos (`IconButton`), como el de mostrar la contraseña, los colores de fondo adoptados en sus estados interactivos (como la combinación de foco `focus` y paso de cursor `hover`, o en el estado activo `active`) presentaban un contraste insuficiente contra el fondo de la interfaz, cayendo por debajo del ratio mínimo requerido de 3:1. Esto dificultaba a los usuarios de baja visión distinguir con claridad los límites interactivos del botón y saber el estado de interacción del mismo.
- **Enfoque y Resolución:** La desactivación del efecto animado de onda (`ripple`) y la redefinición de las paletas de colores en los estados interactivos se implementó de forma centralizada en el tema global de Material-UI dentro del fichero `App.js`, de manera similar a la realizada con los botones (`MuiButton`) en el punto 5.1. Como resultado, todos los botones con icono del sistema reciben el cambio de contraste para sus estados interactivos.
```diff
 MuiIconButton: {
+  defaultProps: { disableFocusRipple: true },
   styleOverrides: {
     root: {
+      "&.Mui-focusVisible": { backgroundColor: "rgba(0, 0, 0, 0.04)" }
     },
+    colorPrimary: {
+      backgroundColor: "#1976d2",
+      color: "#ffffff",
+      "&:hover, &.Mui-focusVisible": { backgroundColor: "#1565C0" },
+      "&:active": { backgroundColor: "#002BBB" },
+      "&.Mui-disabled": { backgroundColor: "#d3d3d3", color: "#595959" },
+    },
+    colorError: {
+      backgroundColor: "#d32f2f",
+      color: "#ffffff",
+      "&:hover, &.Mui-focusVisible": { backgroundColor: "#C62828" },
+      "&:active": { backgroundColor: "#AA0000" },
+      "&.Mui-disabled": { backgroundColor: "#d3d3d3", color: "#595959" },
+    }
   }
 },
```



### 5.4 Botón Mostrar/Ocultar Contraseña: Ausencia del atributo aria-pressed
- **Componente Modificado:** Botón del "ojo" en el campo contraseña (`IconButton`).
- **Instancias / Ubicación:** Icono del ojo al final del campo contraseña (`LoginPage.jsx`).
- **Error (WCAG 4.1.2 Name, Role, Value):** No se informaba al usuario de lectores de pantalla si el interruptor estaba actualmente mostrando u ocultando texto.
- **Enfoque y Resolución:** Inserción dinámica del atributo estado `aria-pressed`. (Ver código conjunto en 5.5).

### 5.5 Botón Mostrar/Ocultar Contraseña: Etiquetado en inglés
- **Componente Modificado:** Atributo de descripción semántica del icono mostrar/ocultar contraseña.
- **Instancias / Ubicación:** Icono del ojo al final del campo contraseña (`LoginPage.jsx`).
- **Error (WCAG 3.1.1 Language of Page / WCAG 4.1.2 Name, Role, Value):** El texto estático "toggle password visibility" no cambiaba dinámicamente según el estado del botón. Además, el idioma de la etiqueta está en inglés por lo que su pronunciación por los lectores de pantalla es incorrecta.
- **Enfoque y Resolución:** Uso de condición ternaria para mostrar los textos de las etiquetas adecuados en función del estado del botón y traducción de estos al español.
```diff
 <IconButton
-  aria-label="toggle password visibility"
+  aria-label={showPassword ? "Ocultar contraseña" : "Mostrar contraseña"}
+  aria-pressed={showPassword}
   onClick={handleClickShowPassword}
 >
```

---

## 6. Mensajes de estado y validación (`FormControl` / `formHelperText`)

### 6.1 Notificación de error en autenticación general
- **Componente Modificado:** Mensaje de error tras el envío del formulario (`Typography`).
- **Instancias / Ubicación:** Texto de error en la pantalla de Login (`LoginPage.jsx`).
- **Error (WCAG 4.1.3 Status Messages):** En caso de fallo en el envío del formulario de inicio de sesión, se mostraba el mensaje de error rojo debajo del formulario, pero no se notificaba de forma automática a los lectores de pantalla.
- **Enfoque y Resolución:** Se configuró el contenedor como región viva (`aria-live="assertive"`) y se inyectó el atributo `role="alert"` en el mensaje de error de tipo `Typography`. Con esto se alerta a los lectores de pantalla para interrumpir la interacción en curso y anunciar automáticamente la detección del error.
```diff
- <FormControl>
-   {error && <Typography color="error">{error}</Typography>}
- </FormControl>
+ <FormControl aria-live="assertive">
+   {error && (
+     <Typography color="error" role="alert">
+       {error}
+     </Typography>
+   )}
+ </FormControl>
```

### 6.2 Notificación de errores en campos individuales
- **Componente Modificado:** Textos de ayuda en los campos de entrada de texto (`TextField` / `formHelperText`).
- **Instancias / Ubicación:** Los textos informativos situados debajo de los campos de Usuario y Contraseña (`LoginPage.jsx`).
- **Error (WCAG 4.1.3 Status Messages):** Al fallar la validación de un campo de entrada individual (Usuario o Contraseña), se muestra un texto informativo de error debajo del elemento afectado. Sin embargo, al igual que en la autenticación general, esta notificación visual de error en el campo correspondiente carecía de una región viva asociada, lo que provocaba que no se informara programáticamente de estos errores a los usuarios con tecnologías de asistencia.
- **Enfoque y Resolución:** Se incorporaron dinámicamente los atributos `aria-live="assertive"` y `role="alert"` en el subcomponente encargado de la descripción del error (`helperText`). Se utilizó la propiedad `slotProps` (aplicada sobre `formHelperText`) para propagar los errores detectados en el DOM de la página. Esto garantiza que las tecnologías de asistencia anuncien automáticamente el error asociado al campo al producirse su detección.
```diff
 <TextField
     error={passwordError}
     helperText={passwordErrorMessage}
     // ...
+    slotProps={{
+        formHelperText: {
+            'aria-live': 'assertive',
+            role: 'alert'
+        }
+    }}
 />
```

### 6.3 Gestión del foco tras errores de validación
- **Componente Modificado:** Lógica de validación de los campos del formulario (`validateInputs`).
- **Instancias / Ubicación:** funcion `validateInputs`. Control previo al envio de los campos del formulario de inicio de sesión (`LoginPage.jsx`).
- **Error (WCAG 2.4.3 Focus Order):** Al validar un campo y detectar un error, el foco no se desplaza al elemento que lo produjo, rompiendo el flujo secuencial lógico esperado.
- **Enfoque y Resolución:** Se modificó la lógica interna de la función `validateInputs` para que gestionara activamente la posición del usuario. Se introdujo una variable de control (`firstInvalid`) que registra el primer campo que no supera la validación y al finalizar las comprobaciones, si se capturó algún campo inválido, el sistema ejecuta programáticamente el método `.focus()` sobre él. Esto transporta automáticamente el foco al origen del fallo para su corrección.
```diff
+        if (firstInvalid) {
+            firstInvalid.focus();
+        }
```

---

## 7. Diseño estructural y formularios (`Card`, `FormContainer`)

### 7.1 Reflow desbordado con Zoom 400%
- **Componente Modificado:** Contenedor de los formularios (`MuiCard`).
- **Instancias / Ubicación:** Envolturas reutilizables del contenido de las páginas del sistema. Por ejemplo, en Login, Usuarios, Unidades, SAICs, Procesos, etc. (`ResponsiveCard.jsx`).
- **Error (WCAG 1.4.10 Reflow):** El componente `Card` poseía un ancho estático inamovible (`width: 640px`). Por ello, al ampliar el navegador hasta alcanzar el Zoom 400% el componente se mostraba cortado por el borde derecho, obligando al usuario a desplazarse horizontalmente (scroll horizontal) para poder leer el contenido.
- **Enfoque y Resolución:** Modificación responsive de las tarjetas para que se adapten a diferentes tamaños de pantalla mediante el uso de `maxWidth` y porcentajes relativos. Esto garantiza que la tarjeta colapse (reflow) correctamente reajustanodose en funcion del tamaño establecido por el usuario y en función de la resolución de la pantalla.
```diff
- const Card = styled(MuiCard)(({ theme }) => ({
-   width: '640px',
- }));
+ const ResponsiveCardBase = styled(MuiCard)(({ theme, maxWidthConfig }) => ({
+   width: '100%',
+   maxWidth: '400px',
+   [theme.breakpoints.up('sm')]: { maxWidth: maxWidthConfig || '800px' },
+ }));
```
