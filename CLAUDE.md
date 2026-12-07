# CLAUDE.md — Sitio de documentación Drontec (formato Monster Dojo)

Responde siempre en **español**. Trabaja **por partes**: termina una sección, muéstrala al usuario
y espera su confirmación antes de pasar a la siguiente.

## Qué es este proyecto

Sitio estático (GitHub Pages) con la documentación del proyecto grupal de
**Análisis y Diseño de Sistemas (INF-241, UMSA)**: *"Sistema Web para la Gestión de Servicio
Técnico en Drontec"* (empresa de reparación y mantenimiento de drones, La Paz, Bolivia).

- Repo de trabajo: https://github.com/IchutaIchuta/drontec-monster-formato
- Sitio publicado: https://ichutaichuta.github.io/drontec-monster-formato/
- Sitio ORIGINAL de Drontec (NO tocar): https://github.com/IchutaIchuta/drontec-servicio-tecnico
  → https://ichutaichuta.github.io/drontec-servicio-tecnico/
- Sitio de REFERENCIA (de otro grupo): https://neyzerick.github.io/Sistema_de_Inventario_de_Monster_Dojo/
  → repo https://github.com/neyzerick/Sistema_de_Inventario_de_Monster_Dojo (un solo index.html)

## Objetivo (regla principal)

- **Diseño/estilo:** se queda el de Drontec (`style.css`, `assets/site.js`, menú lateral,
  modo claro/oscuro, tarjetas `.card`, `.grid.g3`, `.stats`, `.gallery`, figuras y tablas).
  NO volver al estilo visual de Monster Dojo (el usuario lo probó y prefirió el de Drontec).
- **Contenido/estructura:** debe ser semejante al de Monster Dojo. Las secciones que Drontec
  tiene y Monster NO tiene **se quitan** (preguntar antes de borrar contenido valioso).
- El tema sigue siendo Drontec (no copiar textos de Monster Dojo, solo su estructura).
- Si se usa una skill de diseño: solo para pulir (espaciados, jerarquía, móvil), **sin cambiar
  colores, logo ni identidad** de Drontec.

## Estructura de archivos

```
index.html        Inicio (YA TERMINADO)
parte-1.html      Marco Teórico            (pendiente de adaptar)
parte-2.html      Análisis Estructurado    (pendiente de adaptar)
parte-3.html      Orientado a Objetos      (pendiente de adaptar)
video.html        Video                    (pendiente de revisar)
contactos.html    Contactos                (pendiente de revisar)
style.css         Estilos de Drontec (+ bloque añadido al final: .card .tag / .card .mini)
assets/site.js    Menú, tema, tarjetas de vista previa
img/              Fotos del taller, logo y diagramas (PNG)
css/ js/ images/  SOBRANTES de una primera prueba con estilo Monster → el sitio no las usa,
                  el usuario debe confirmar antes de borrarlas
```

Al cambiar `style.css` sube la versión en todos los HTML (`style.css?v=5` → `v=6`) para evitar caché.

## Lo que ya se hizo

### Inicio (index.html) — TERMINADO y aprobado
Orden actual (equivale al Inicio de Monster Dojo):
1. Hero con foto (`img/hero-dron.jpg`), título, subtítulo, descripción, botones
   "Explorar Documentación" y "Ver Demo".
2. 4 cifras: 22 acontecimientos, 9 estados de orden, 14 entidades, 4 integrantes.
3. "Servicios Técnicos de Drontec": 9 tarjetas (equivalen al catálogo de 9 juegos de Monster),
   cada una con etiqueta y 3 datos: Tiempo / Garantía / Repuestos.
   ⚠️ Los tiempos y garantías son EJEMPLOS inventados: confirmar con el usuario los valores reales.
4. "Del diagnóstico a la entrega": galería con `dron-desarmado.jpg` y `dron-armado.jpg`
   (Monster no la tiene, pero el usuario PIDIÓ conservar las fotos).
5. "Características Principales": 6 tarjetas (seguimiento por código, cotización preliminar,
   control de repuestos, asignación de técnicos, roles y accesos, historial de órdenes).

Se quitaron del Inicio: "Así atiende Drontec un equipo" (6 pasos), "Quiénes usan el sistema",
"Documentación del proyecto" y "Datos del proyecto" (docente/integrantes).

## Lo que falta (en este orden)

### 1. Marco Teórico (parte-1.html)
Monster tiene: Introducción, Antecedentes, **Objetivos**, Planteamiento del Problema,
Árbol de Problemas, Formulación del Problema, Propósito del Estudio, Metodología.
Drontec tiene además: Justificación, Alcances y delimitaciones, Planificación → candidatas a quitar.
Drontec NO tiene sección "Objetivos" separada → consultar con el usuario si se agrega.
"Método e instrumentos" de Drontec ≈ "Metodología" de Monster.

### 2. Análisis Estructurado (parte-2.html)
Monster tiene:
- Página "Análisis Estructurado": Problemática + Modelos utilizados.
- Modelo Ambiental: Declaración de Propósitos, Diagrama de Contexto, Lista de Acontecimientos.
- Modelo de Comportamiento: Diagrama General del Sistema, Niveles de DFD,
  Diccionario de Datos, Diagrama Entidad-Relación.
Drontec tiene además: "Supuestos por confirmar" y "Diagrama de transición de estados" → candidatas
a quitar. Drontec acompaña cada diagrama con tablas explicativas (Monster solo pone imágenes):
preguntar si se conservan.

### 3. Orientado a Objetos (parte-3.html)
Monster: Diagrama de clases, CU de Sistema, CU de Negocio, CU de tipo texto expandido.
Drontec ya tiene las mismas 4 → revisar que no sobre nada.

### 4. Video y Contactos
Monster: 2 videos de YouTube (uno de análisis estructurado y otro de orientado a objetos)
y contactos (correo, teléfono, sitio, ubicación). Comparar con video.html y contactos.html.

### 5. Menú lateral
Al final, actualizar los enlaces del menú (en TODOS los HTML) para que coincidan con las
secciones que queden.

## Cómo trabajar

1. Antes de cada parte: comparar con la referencia y mostrarle al usuario una lista de
   "se queda / se quita / se agrega". Esperar su OK.
2. Editar, revisar en el navegador (abrir el HTML local) y luego `git add`, `git commit`, `git push`.
3. GitHub Pages tarda 1–2 minutos en publicar; recargar con Ctrl+F5.

## Datos del proyecto (por si se necesitan)
- Materia: Análisis y Diseño de Sistemas, INF-241 — UMSA, Carrera de Informática
- Docente: M. Sc. Miguel Cotaña Mier
- Integrantes: Apaza Mamani Hugo, Ichuta Tuco Abraham, Tarqui Condori Jhonatan Caleb,
  Yupanqui Chupicani Oscar
- La Paz, Bolivia, octubre de 2026
