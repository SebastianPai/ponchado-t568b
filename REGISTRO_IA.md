# Registro del uso de IA

Fecha: 13 de diciembre de 2026. No se compartieron datos de aprendices con ninguna herramienta.

| Herramienta | Para qué se usó |
|---|---|
| NotebookLM (hoy Gemini Notebook) | Organizar ocho fuentes, extraer ideas clave, contrastarlas, sintetizar, formular preguntas y estructurar los conceptos |
| Gemini | Fotografías |
| Claude | Buscar y comprobar fuentes, operar las otras dos herramientas con los prompts de este registro, programar la guía, las ilustraciones y la animación, y redactar borradores |

La conversación de Gemini es pública: https://share.gemini.google/osSseIzjiNPG

## 1. Fuentes del cuaderno

1. Fluke Networks (2014). Terminating a Category 6, 5e and 5 connector.
2. Fluke Networks (2014). Diagnosing wiremap faults - MicroScanner2.
3. Fluke Networks (2018). Wire map testing: It's not all about color.
4. Fluke Networks (2018). An exception to every rule.
5. Fiber Optic Association. Testing UTP premises cabling: Wiremap.
6. Fiber Optic Association. UTP cabling termination.
7. Xataka Móvil (2012). Cómo hacer nuestro propio cable de red paso a paso.
8. CAST (2024). Support multiple ways to perceive information.

La 7 contradice a la 1 en el destrenzado. Se incluyó sabiendo esto, para comprobar si la IA lo detectaba.

## 2. NotebookLM

### Iteración 1: ideas clave

> Soy instructor técnico y preparo un recurso para aprendices de 15-16 años que van a ponchar su primer cable directo T568B con conector RJ45. Identifica las 8 ideas clave que necesitan para hacerlo bien y verificarlo. Tabla con 4 columnas: idea clave | dato concreto | en qué paso del ponchado se aplica | fuente. Usa solo las fuentes del cuaderno. Si dos fuentes se contradicen en algún paso, dilo en un apartado final «Contradicciones» e indica cuál está mejor respaldada. Si un dato no aparece en las fuentes, escribe NO CONSTA.

**Resultado.** Tabla útil y con citas. Reconoció que la secuencia completa de colores NO CONSTA en el texto de las fuentes.
**Fallos.** Puso un máximo de 13 mm de destrenzado y, dos filas después, recomendó dejar 15 mm de hilo recto. No señaló la contradicción de Xataka Móvil.

### Iteración 2: contradicción entre fuentes

> Tu tabla tiene un fallo: en la idea 2 pones un máximo de 13 mm de destrenzado y en la idea 4 recomiendas dejar 1,5 cm de pares al aire, que son 15 mm. Además, la guía de Xataka Móvil dice que hay que destrenzar y estirar los pares lo máximo posible, y no lo señalaste en «Contradicciones». Compara literalmente qué dice cada fuente sobre este paso, corrige las ideas 2 y 4 y explica en 2 frases, para un chico de 15 años, por qué importa conservar el trenzado. Ten en cuenta que en un conector RJ45 no se puede dejar 0 mm: hay que destrenzar lo justo para ordenar los hilos.

**Resultado.** Reconoció la contradicción y dio prioridad a Fluke Networks y a la FOA.
**Fallo.** Mantuvo los 15 mm con una explicación que no está en las fuentes (que dentro del conector no cuentan).
**Decisión.** Rechazado. La guía usa 13 mm como máximo.

### Iteración 3: síntesis, preguntas y estructura

> No acepto los 15 mm: si los hilos rectos miden 15 mm, se supera el máximo de 13 mm estén dentro o fuera del conector. En mi recurso usaré entre 12 y 13 mm. Con esa corrección: 1) SÍNTESIS de máximo 150 palabras, en frases cortas y lectura fácil para 10.º grado, sobre por qué un cable puede verse bien y fallar. 2) PREGUNTAS: 5 preguntas de predecir-observar-explicar sobre cables con falla (hilo abierto, corto, par invertido, pares cruzados, par dividido); para cada una: qué se ve en el probador, causa probable y fuente. Aclara cuál de ellas NO detecta un probador básico de continuidad. 3) ESTRUCTURA CONCEPTUAL: esquema jerárquico de 3 niveles con los bloques preparar, conectar, verificar y diagnosticar. Usa solo las fuentes y marca NO CONSTA lo que falte.

**Uso.** La síntesis da el subtítulo de la guía; las cinco preguntas, la etapa «Diagnostica»; la estructura, el orden de las etapas.

### Mapa mental

> Ponchado de un cable directo T568B: preparar, conectar, verificar y diagnosticar. Solo lo que necesita un aprendiz de 15 años; máximo 13 mm de destrenzado.

## 3. Gemini: fotografías

### Iteración 1: conector

> Crea una imagen: fotografía macro realista de un conector RJ45 transparente con los 8 hilos de un cable UTP ordenados según T568B, visto desde el lado de los contactos dorados, con la pestaña abajo. Orden exacto de izquierda a derecha: blanco-naranja, naranja, blanco-verde, azul, blanco-azul, verde, blanco-marrón, marrón. Fondo de mesa de taller, luz natural, sin texto.

**Fallo.** Dibujó el conector visto desde la punta. Desde ahí el pin 1 está a la derecha, así que el orden sale en espejo. El prompt no decía por dónde entra el cable.

### Iteración 2: corrección

> La imagen es técnicamente incorrecta: el conector se ve desde la punta, y desde ahí el pin 1 queda a la DERECHA, así que tu orden sale en espejo. Además, la cubierta azul no entra en el conector. Corrígela: vista cenital (desde arriba), contactos dorados hacia la cámara, punta del conector en la parte SUPERIOR de la imagen y cable entrando por la parte INFERIOR. La cubierta gris del cable debe entrar unos milímetros dentro del conector. Orden de izquierda a derecha: blanco-naranja, naranja, blanco-verde, azul, blanco-azul, verde, blanco-marrón, marrón. Sin texto.

**Resultado.** Orden y orientación correctos. La cubierta sigue entrando demasiado poco.
**Decisión.** Las fotos no sirven como modelo, pero sí como ejercicio: los aprendices buscan el fallo de cada una en «Inspecciona». Las instrucciones usan dibujos programados, con el orden de pines definido una sola vez en `escenas.js`.

### Imagen 3: mesa de taller

> Ahora crea otra imagen distinta, horizontal 16:9: fotografía realista, vista cenital, de una mesa de madera de un taller de redes de un colegio colombiano, ordenada antes de empezar la práctica: una ponchadora RJ45 metálica, un pelacables, una bolsa pequeña con conectores RJ45 transparentes, un probador de cable de red básico de dos piezas con 8 luces numeradas, unas gafas de seguridad y un rollo de cable UTP gris. Sin personas, sin marcas, sin logotipos. Luz natural lateral. Deja espacio libre en el tercio izquierdo.

**Resultado.** Aceptada para la portada.

## 4. Claude: guía, ilustraciones y vídeo

Se le pidió desarrollar la actividad a partir del enunciado, la secuencia de la Actividad 1 y las respuestas anteriores, con estas decisiones del autor: cuaderno en NotebookLM, publicación en GitHub Pages y voz propia en los vídeos, sin voces generadas con IA.

Cambios tras las pruebas:

- Los subtítulos no se veían al abrir la guía sin internet. Se incrustaron en el código.
- Se eliminó la frase «es el error más común», sobre el orden del hilo verde, porque ninguna fuente la respaldaba.
- La voz del vídeo es la del autor, sin voces generadas con IA. Claude cortó las tomas repetidas, niveló el volumen y ajustó la animación a la grabación.
- El vídeo dice que el probador «comprueba la conexión, pero no certifica la velocidad», en línea con la Actividad 1.
