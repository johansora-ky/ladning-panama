```
DOCUMENTO DE ARQUITECTURA WEB
```
# Estructura de Landing Page: Álbum Jack

### Campaña Comercial Mundialista – Localización: Panamá

```
Solicitante: Equipo de Marketing Local(Panamá) / Carlos (T&C) Fecha de Creación: 01 de junio de 2026
```
```
Objetivo de la Landing:
```
```
Visibilidad de la dinámica
comercial y TyC del Álbum
Jack
```
```
Vigencia Campaña: 01 de junio al 10 de juliode 2026
```
```
Estado de
Implementación:
```
```
Fase 1: Panamá (Piloto
para posterior replicabilidad
regional)
```
```
Disponibilidad Web:
```
```
Hasta el 15 de julio de
2026 (Cierre de
redenciones)
```
## 1. Introducción y Enfoque Estratégico

El presente documento define la estructura de contenidos, el mapa de navegación y la distribución visual
(wireframe conceptual) para la Landing Page de la campaña **"Álbum Jack PANAMÁ"**. El objetivo principal
de este sitio web es centralizar la comunicación de la dinámica comercial durante el mes del mundial,
incentivando las ventas mediante una experiencia digital clara, atractiva y responsiva.

La página web funcionará como el núcleo informativo oficial de la campaña, permitiendo a los usuarios
entender el proceso de obtención del álbum, los beneficios del merchandising y la experiencia exclusiva de la
"Tarjeta Dorada".

## 2. Arquitectura de Información y Secciones de la Landing Page

A continuación, se detalla la disposición secuencial de la Landing Page desde el encabezado hasta el pie de
página (Scroll Vertical continuo):

```
SECCIÓN 1: HERO BANNER (PANTALLA DE INICIO)
```
```
Objetivo Visual: Impactar de forma inmediata, transmitir la temática futbolística/mundialista y capturar
el interés del usuario.
```
```
Componentes Izquierda (Texto y Conversión):
Titular Principal (H1): ¡Vive la Emoción del
Mundial con el Álbum Jack!
Subtítulo: Descubre cómo conseguir tu álbum,
colecciona las "baratijas" oficiales y participa
por experiencias exclusivas.
```
```
Componente Derecha (Elemento Interactivo
Solicitado):
```
```
[Placeholder: Elemento Animado GIF / Lottie]
Mockup interactivo del Álbum Jack: Animación en
bucle donde se muestran las páginas del álbum
```
#### •

#### •


```
Botón de Acción Principal (CTA): BOTÓN
"Ver Puntos de Venta / Activación" (Ancla a la
Sección 4).
```
```
pasando de forma fluida. Transmite la experiencia
física del producto en el ecosistema digital.
```
**SECCIÓN 2: MECÁNICA DE LA CAMPAÑA ("¿CÓMO FUNCIONA?")**

```
Objetivo Visual: Explicar de forma sumamente gráfica y con pasos sencillos (1, 2, 3) cómo el cliente
accede a los beneficios.
```
```
Paso 1: Compra u
Obtención
```
```
Por la compra de un producto
seleccionado o mediante la
aprobación de un crédito
(según aplique en el punto de
venta), el cliente recibe
directamente su Álbum del
Mundial.
```
```
Paso 2: Coleccionables y
Merch
```
```
Adicionalmente, el usuario
podrá recibir "baratijas" o
merchandising oficial (stickers,
souvenirs u otros artículos
promocionales) sujetos a
disponibilidad y montos
mínimos.
```
```
Paso 3: Dinámicas
Adicionales
```
```
Potenciación de la entrega
mediante la Ruta Mundialista
y la participación activa en las
Encuestas por Redes
Sociales.
```
#### SECCIÓN 3: BENEFICIO EXCLUSIVO – TARJETA DORADA (EXPERIENCIA BTL)

```
Esta sección contará con un diseño destacado (fondos oscuros o dorados premium) para denotar
exclusividad. Informa al cliente sobre el elemento aleatorio que viene dentro de algunos álbumes
seleccionados.
```
```
Dinámica para Usuarios con Tarjeta Dorada:
Presentación: El cliente debe acudir con su tarjeta dorada física a los puntos de activación BTL
autorizados.
El Reto ("Tiro al Arco"): Tendrá un (1) intento único para patear al arco en la cancha habilitada en
el punto de venta.
Premios Instantáneos: Dependiendo del resultado (¡Si anota Gol o si el tiro falla!), ganará
diferentes variantes del merchandising oficial de la marca.
```
**SECCIÓN 4: AGENDA, FECHAS Y RUTA MUNDIALISTA**

```
Objetivo Visual: Proveer utilidad al usuario para que sepa cuándo y dónde asistir.
```
```
Fechas de la Campaña: Válido del 1 de junio al 10 de julio de 2026.
```
#### •

#### 1.

#### 2.

#### 3.

#### •


```
Buscador / Lista de Sucursales: Desglose de puntos autorizados en Ciudad de Panamá y
provincias para la entrega de álbumes y activación de la cancha de fútbol BTL.
Integración Social: Enlace directo a las encuestas de redes sociales integradas para habilitar la
entrega de souvenirs adicionales.
```
```
SECCIÓN 5: PIE DE PÁGINA Y TÉRMINOS Y CONDICIONES (T&C)
```
```
Normas Generales de la Campaña:
```
- La tarjeta dorada es estrictamente personal e intransferible, válida para su uso una sola vez por cliente.
- La campaña aplica única y exclusivamente durante las fechas vigentes (01 de junio al 10 de julio de 2026).
- La entrega de premios y merchandising oficial está sujeta a la disponibilidad de stock en el punto de venta respectivo.
- La participación en cualquiera de las actividades del sitio o puntos físicos implica la aceptación absoluta de las
condiciones de la dinámica comercial.
- Deslinde legal estándar para Panamá y logotipos de las marcas participantes.

## 3. Especificaciones Técnicas para el Equipo de Diseño y Desarrollo

**A. Elemento Animado (GIF / Contenedor Multimedia)**

```
Formato Recomendado: GIF optimizado de alta velocidad o archivo JSON de Lottie (para transiciones
vectoriales más limpias sin pérdida de resolución).
Comportamiento del Loop: El álbum debe mostrar una portada atractiva, abrirse solo, pasar 2 o 3
páginas interiores mostrando siluetas de stickers/jugadores y cerrarse de manera fluida para reiniciar el
ciclo.
Optimización de Peso: Peso máximo de 1.5 MB para evitar retrasos en la carga móvil (First Contentful
Paint).
```
**B. Criterio de Escalabilidad Regional (Países Posteriores)**

La estructura se ha diseñado bajo una arquitectura modular. El código base y las hojas de estilo (CSS)
permitirán al equipo de **MKT Local** de los próximos países duplicar el sitio web y únicamente parametrizar:
los puntos de activación, el listado de productos seleccionados que aplican para el crédito/compra, y las
fechas de vigencia locales particulares.

```
Documento técnico confidencial - Campaña Álbum Jack 2026. Todos los derechos reservados.
```
#### •

#### •

#### •

#### •

#### •


