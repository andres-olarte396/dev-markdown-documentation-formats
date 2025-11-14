# 🎓 Mejoras Implementadas para Formato de Tesis

## ✅ Cambios Realizados

### 1. Nuevos Estilos CSS (`styles/apa.css`)

Se agregaron clases especiales para documentos tipo tesis/trabajos de grado:

#### Portada Institucional (`.thesis-title-page`)
- Título centrado en mayúsculas (14pt)
- Margen superior de 6cm
- Formato para autores, asesores e información institucional
- Salto de página automático

#### Dedicatoria (`.dedication-page`)
- Página completa independiente
- Título centrado en mayúsculas
- Margen superior de 3cm
- Texto justificado con nombres en negrita
- Saltos de página antes y después

#### Agradecimientos (`.acknowledgments-page`)
- Mismo formato que dedicatoria
- Página independiente
- Texto justificado

#### Tabla de Contenido (`.table-of-contents`)
- Página independiente
- Título centrado
- Lista sin viñetas
- Espaciado apropiado

#### Índices de Figuras, Tablas y Anexos
- Formato consistente con tabla de contenido
- Páginas independientes para cada índice

---

## 🔧 Detección Automática

### En `src/apa.processor.js` y `src/build.js`

Nueva función `processThesisSections()` que detecta automáticamente:

1. **Portada de Tesis**: Detecta H1 seguido de patrones institucionales
   - Busca palabras clave: `**Autor`, `Universidad`, `Maestría`, `Magíster`, `Doctorado`
   - Aplica clase `.thesis-title-page`

2. **Dedicatoria**: Detecta `## Dedicatoria`
   - Envuelve en `<div class="dedication-page">`
   - Todo el contenido hasta el siguiente `---`

3. **Agradecimientos**: Detecta `## Agradecimientos`
   - Envuelve en `<div class="acknowledgments-page">`

4. **Tabla de Contenido**: Detecta `## Tabla de Contenido`
   - Aplica clase `.table-of-contents`

5. **Índices**: Detecta:
   - `## Índice de Figuras` / `## Lista de Figuras`
   - `## Índice de Tablas` / `## Lista de Tablas`
   - `## Índice de Anexos` / `## Lista de Anexos`

---

## 📋 Estructura Recomendada para Tesis

```markdown
# TÍTULO COMPLETO DE LA TESIS EN MAYÚSCULAS

**Autoras:**  
Nombre Completo  
Nombre Completo

**Asesora:**  
Nombre del Asesor, Título Académico

**Trabajo de investigación como requisito para optar al título de:**  
Magíster en [Campo]

**Universidad Nombre Completo**  
**Maestría en [Campo]**  
**2025**

---

## Dedicatoria

**Autor 1:**  
Texto de dedicatoria personal...

**Autor 2:**  
Texto de dedicatoria personal...

---

## Agradecimientos

Texto de agradecimientos compartidos...

---

## Tabla de Contenido

1. Introducción .................................. 1
2. Marco Teórico ................................ 10
3. Metodología .................................. 25
...

---

## Índice de Figuras

Figura 1. Título de la figura ................... 15
Figura 2. Otra figura ........................... 23
...

---

## Índice de Tablas

Tabla 1. Título de la tabla ..................... 18
Tabla 2. Otra tabla ............................. 30
...

---

## Introducción

(Inicia el contenido principal del documento)
```

---

## 🎯 Resultados

### Antes
- Portada genérica APA
- Dedicatoria y agradecimientos como secciones normales
- Sin formato especial para índices

### Ahora
- ✅ Portada institucional detectada automáticamente
- ✅ Dedicatoria en página independiente con formato apropiado
- ✅ Agradecimientos en página independiente
- ✅ Tabla de contenido e índices en páginas separadas
- ✅ Saltos de página automáticos entre secciones
- ✅ Formato profesional para trabajos de grado

---

## 📦 Archivos Modificados

1. **styles/apa.css** - Agregados ~200 líneas de estilos para tesis
2. **src/apa.processor.js** - Nueva función `processThesisSections()`
3. **src/build.js** - Integrada detección de secciones especiales
4. **public/apa.css** - Actualizado
5. **public/apa.processor.js** - Actualizado

---

## 🚀 Uso

### Generar PDF de Tesis

```bash
npm run build ejemplos/ejemplo2.md
```

### En el Visor Web

1. Abrir `http://localhost:8080`
2. Cargar archivo Markdown de tesis
3. Las secciones se formatearán automáticamente
4. Imprimir a PDF desde el navegador

---

## 📊 Comparación

| Aspecto | Antes | Ahora |
|---------|-------|-------|
| **Portada** | Genérica APA | Institucional detectada |
| **Dedicatoria** | Sección normal | Página independiente |
| **Agradecimientos** | Sección normal | Página independiente |
| **Índices** | Sin formato | Páginas separadas |
| **Saltos de página** | Manual con `---` | Automáticos en secciones |
| **Detección** | Manual | Automática por contenido |

---

## 💡 Notas Técnicas

### Patrón de Detección

La función `processThesisSections()` usa expresiones regulares para:

1. Identificar H1 seguido de contenido institucional
2. Buscar H2 con títulos específicos
3. Capturar contenido hasta el siguiente `---` (page-break)
4. Envolver en divs con clases apropiadas

### CSS Especializado

- Márgenes superiores de 3-6cm para páginas especiales
- `page-break-before: always` y `page-break-after: always`
- Centrado y transformación a mayúsculas para títulos
- Texto justificado en dedicatorias y agradecimientos

---

## ✨ Ventajas

1. **Cero Configuración**: Solo usar la estructura de Markdown recomendada
2. **Detección Inteligente**: Reconoce automáticamente secciones especiales
3. **Compatible**: Funciona con documentos APA normales sin afectarlos
4. **Profesional**: Formato institucional apropiado para tesis
5. **Flexible**: Acepta variaciones en nombres de secciones

---

*Implementado: 13 de noviembre de 2025*
*Archivo generado: `ejemplos/ejemplo2.pdf` (3,032 KB)*
