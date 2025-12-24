# 📄 Sistema de Documentación Académica Multi-formato

Sistema completo para generar documentos académicos profesionales en **PDF y Word** con soporte para **7 estilos de citación** desde archivos Markdown.

## 🎓 Estilos Académicos Soportados

| Estilo        | Disciplina                               | Formato de Citas | Archivo Config               |
| ------------- | ---------------------------------------- | ---------------- | ---------------------------- |
| **APA 7**     | Psicología, Educación, Ciencias Sociales | (Autor, Año)     | `config/zappa.apa.config.js` |
| **IEEE**      | Ingeniería, Tecnología, Computación      | [1], [2], [3]    | `config/ieee.config.js`      |
| **Vancouver** | Medicina, Biomedicina                    | (1), (2) o ¹     | `config/vancouver.config.js` |
| **MLA**       | Literatura, Humanidades, Artes           | (Autor página)   | `config/mla.config.js`       |
| **Chicago**   | Historia, Humanidades                    | Notas al pie¹    | `config/chicago.config.js`   |
| **Harvard**   | Ciencias, Negocios, Economía             | (Autor Año)      | `config/harvard.config.js`   |
| **AMA**       | Medicina Clínica                         | Superíndice¹     | `config/ama.config.js`       |

## ✨ Características Principales

### 🎨 Multi-formato Académico

- ✅ **7 estilos de citación** completos y profesionales
- 📐 **Configuración automática** de márgenes, tipografía y espaciado
- � **Niveles de encabezado** específicos por estilo
- 🔢 **Referencias numeradas o alfabéticas** según el estilo

### 📄 Exportación Dual

- 🖨️ **PDF de alta calidad** usando Puppeteer
- 📝 **Documentos Word (.docx)** editables con formato idéntico
- 🎯 **Paridad completa** entre PDF y Word

### 🎓 Documentos Académicos Completos

- 📝 **Portada automática** desde metadatos YAML
- 📚 **Referencias formateadas** con sangría francesa/numeración
- 📑 **Soporte para tesis**: Portadas institucionales, dedicatorias, índices
- 🎭 **Detección automática**: Artículos vs. tesis
- 📊 **Tablas y figuras** formateadas según normas

### 🌐 Interfaz Interactiva

- 🎨 **Visualización en tiempo real** en navegador
- 🔄 **Cambio dinámico** entre estilos académicos
- ✅ **Validación automática** de cumplimiento de normas
- 📊 **Estadísticas del documento**: palabras, páginas, referencias

### 🛠️ Herramientas Avanzadas

- 🎯 **Saltos de página inteligentes**: Evita páginas en blanco
- 📐 **Sangría automática**: Según reglas de cada estilo
- � **Validación de formato**: Verifica cumplimiento de normas
- 📈 **Optimización de páginas**: Distribución eficiente del contenido

## 🚀 Inicio Rápido

### 1. Instalar dependencias

```powershell
npm install
```

### 2. Visualizar en navegador

```powershell
npm run dev
```

Abre http://localhost:8080 en tu navegador.

### 3. Generar PDF desde línea de comandos

```powershell
npm run build ejemplos/ejemplo.md
```

### 4. Generar documento Word (.docx)

```powershell
npm run build:word ejemplos/ejemplo.md
```

## 📁 Estructura del Proyecto

```
dev-markdown-documentation-formats/
│
├── config/                      # Configuraciones de estilos académicos
│   ├── zappa.apa.config.js     # APA 7ma edición
│   ├── ieee.config.js          # IEEE (Ingeniería)
│   ├── vancouver.config.js     # Vancouver (Medicina)
│   ├── mla.config.js           # MLA (Literatura)
│   ├── chicago.config.js       # Chicago (Historia)
│   ├── harvard.config.js       # Harvard (Ciencias)
│   └── ama.config.js           # AMA (Medicina Clínica)
│
├── src/                        # Código fuente
│   ├── build.js                # Generador de PDF (Puppeteer)
│   ├── build-word.js           # Generador de Word (docx.js)
│   ├── server.js               # Servidor Express con API
│   ├── style-manager.js        # Gestor de estilos académicos
│   ├── apa.processor.js        # Procesador APA
│   ├── ieee.processor.js       # Procesador IEEE
│   ├── vancouver.processor.js  # Procesador Vancouver
│   ├── mla.processor.js        # Procesador MLA
│   ├── chicago.processor.js    # Procesador Chicago
│   ├── harvard.processor.js    # Procesador Harvard
│   ├── ama.processor.js        # Procesador AMA
│   └── apa.print.js            # Scripts de impresión y validación
│
├── styles/                     # Hojas de estilo CSS
│   ├── apa.css                 # Estilos APA 7
│   ├── ieee.css                # Estilos IEEE
│   ├── vancouver.css           # Estilos Vancouver
│   ├── mla.css                 # Estilos MLA
│   ├── chicago.css             # Estilos Chicago
│   ├── harvard.css             # Estilos Harvard
│   └── ama.css                 # Estilos AMA
│
├── public/                     # Archivos públicos (interfaz web)
│   ├── index.html              # Visualizador interactivo
│   ├── apa.css                 # Estilos públicos APA
│   ├── apa.processor.js        # Procesador público APA
│   └── apa.print.js            # Scripts de impresión públicos
│
├── ejemplos/                   # Documentos de ejemplo
│   ├── ejemplo.md              # Artículo académico APA
│   ├── ejemplo-ieee.md         # Ejemplo formato IEEE
│   ├── ejemplo-vancouver.md    # Ejemplo formato Vancouver
│   ├── ejemplo-tablas.md       # Demostración de tablas
│   └── ejemplo-con-saltos.md   # Saltos de página
│
├── doc/                        # Documentación técnica
│   ├── REQUERIMENT.md          # Especificaciones del sistema
│   ├── ESTILOS-ACADEMICOS.md   # Guía de estilos soportados
│   ├── COMANDOS.md             # Referencia de comandos
│   ├── ESTRATEGIA-TESIS.md     # Manejo de tesis
│   ├── EXPORTACION-WORD.md     # Guía exportación Word
│   ├── PARIDAD-PDF-WORD.md     # Comparación formatos
│   ├── SALTOS-PAGINA.md        # Sistema de saltos
│   └── OPTIMIZACION-PAGINAS.md # Optimización de páginas
│
├── temp/                       # Archivos temporales (generados)
├── package.json                # Dependencias y scripts
├── .gitignore                  # Exclusiones de Git
├── README.md                   # Este archivo
├── QUICKSTART.md               # Guía de inicio rápido
└── IMPLEMENTATION.md           # Resumen de implementación
```

## 📝 Formato del Documento Markdown

### Frontmatter (Metadatos)

Incluye metadatos en formato YAML al inicio del documento:

```markdown
---
title: Título del Trabajo
author: Nombre del Autor
affiliation: Institución
course: Nombre del Curso
instructor: Nombre del Instructor
date: 13 de noviembre de 2025
runningHead: TÍTULO CORTO
abstract: Texto del resumen aquí...
keywords: palabra1, palabra2, palabra3
---
```

### Niveles de Encabezado APA

```markdown
# Nivel 1. Centrado, Negrita

## Nivel 2: Alineado Izquierda, Negrita

### Nivel 3: Alineado Izquierda, Negrita, Cursiva

#### Nivel 4: Sangrado, Negrita

##### Nivel 5: Sangrado, Negrita, Cursiva
```

### Saltos de Página

Para crear un salto de página y comenzar una nueva sección en página separada:

```markdown
# Sección 1

Contenido de la primera página...

---

# Sección 2

Esta sección comienza en una página nueva.
```

El separador `---` se convierte automáticamente en un salto de página al imprimir o generar PDF.

### Citas

**Cita corta (inline):**

```markdown
Según García (2023), "el texto va entre comillas" (p. 45).
```

**Cita larga (más de 40 palabras):**

```markdown
> Esta es una cita larga que tiene más de 40 palabras.
> Se muestra como bloque sangrado sin comillas.
> La referencia va después del punto final.
```

### Referencias

```markdown
# Referencias

García, M. (2023). _Título del libro_. Editorial.

López, J., & Pérez, S. (2024). Título del artículo. _Revista Académica_, _10_(2), 45-67.
```

## 🛠️ Comandos Disponibles

### Comandos Principales

| Comando                           | Descripción                             |
| --------------------------------- | --------------------------------------- |
| `npm run dev`                     | Servidor local en http://localhost:8080 |
| `npm run build <archivo.md>`      | Generar PDF desde Markdown              |
| `npm run build:word <archivo.md>` | Generar Word desde Markdown             |
| `npm run build:example`           | Generar PDF del ejemplo                 |
| `npm run build:word:example`      | Generar Word del ejemplo                |
| `npm run lint:md`                 | Validar formato Markdown                |
| `npm run format:md`               | Formatear archivos Markdown             |

### Generación con Estilos Específicos

```powershell
# APA 7 (por defecto)
npm run build ejemplos/ejemplo.md

# IEEE (Ingeniería)
node src/build.js ejemplos/ejemplo.md --style=ieee

# Vancouver (Medicina)
node src/build.js ejemplos/ejemplo.md --style=vancouver

# MLA (Literatura)
node src/build.js ejemplos/ejemplo.md --style=mla

# Chicago (Historia)
node src/build.js ejemplos/ejemplo.md --style=chicago

# Harvard (Ciencias)
node src/build.js ejemplos/ejemplo.md --style=harvard

# AMA (Medicina Clínica)
node src/build.js ejemplos/ejemplo.md --style=ama
```

### Exportación a Word con Estilos

```powershell
# Word con formato APA
npm run build:word ejemplos/ejemplo.md

# Word con formato IEEE
node src/build-word.js ejemplos/ejemplo.md --style=ieee

# Word con formato Vancouver
node src/build-word.js ejemplos/ejemplo.md --style=vancouver
```

## 🌐 Uso del Visualizador Web

### Interfaz Interactiva

1. Inicia el servidor:

   ```powershell
   npm run dev
   ```

2. Abre http://localhost:8080 en tu navegador

3. Usa los controles en la esquina inferior derecha:
   - **� Selector de Estilo**: Cambia entre APA, IEEE, Vancouver, MLA, Chicago, Harvard, AMA
   - **�📂 Cargar Markdown**: Selecciona tu archivo .md
   - **🖨️ Imprimir / PDF**: Abre diálogo de impresión (Ctrl+P)
   - **� Exportar a Word**: Genera documento .docx editable
   - **�📊 Estadísticas**: Muestra conteo de palabras y páginas
   - **✅ Validar Formato**: Verifica cumplimiento de normas

### Cambio Dinámico de Estilos

El visualizador permite cambiar entre estilos en tiempo real:

1. Selecciona el estilo deseado en el menú desplegable
2. El documento se reformatea automáticamente
3. Puedes exportar en cualquier formato seleccionado

## 🖨️ Generar PDF

### Desde el navegador

1. Carga tu documento Markdown
2. Presiona `Ctrl+P` (Windows/Linux) o `Cmd+P` (Mac)
3. Selecciona "Guardar como PDF"
4. Guarda el archivo

### Desde línea de comandos

```powershell
# Generar PDF del ejemplo
npm run build ejemplos/ejemplo.md

# Especificar archivo de salida
npm run build ejemplos/ejemplo.md output/mi-documento.pdf
```

## ⚙️ Configuración APA

El archivo `config/zappa.apa.config.js` contiene todos los parámetros APA:

- **Márgenes**: 2.54 cm en todos los lados
- **Tipografía**: Times New Roman 12pt
- **Espaciado**: Doble espacio (line-height: 2)
- **Sangría**: 1.27 cm (0.5 pulgadas)

Puedes modificar estos valores según tus necesidades.

## 📊 Parámetros APA 7 Implementados

### ✅ Portada

- Título centrado y en negrita
- Autor, afiliación, curso, instructor, fecha
- Running head opcional

### ✅ Resumen (Abstract)

- Título "Resumen" centrado
- Párrafo sin sangría
- Palabras clave con sangría

### ✅ Cuerpo del Documento

- Doble espacio en todo el texto
- Sangría de 1.27 cm en primera línea
- 5 niveles de encabezado según normas APA

### ✅ Referencias

- Orden alfabético
- Sangría francesa de 1.27 cm
- Doble espacio

### ✅ Formato de Página

- Tamaño carta (Letter)
- Márgenes de 2.54 cm
- Numeración en esquina superior derecha
- Running head en esquina superior izquierda

## 🎯 Ejemplos de Uso

### Documento Académico Completo

Ver `ejemplos/ejemplo.md` para un ejemplo completo con:

- Portada
- Resumen con palabras clave
- Introducción con múltiples niveles
- Metodología
- Resultados con tablas
- Discusión
- Conclusiones
- Referencias en formato APA

### Crear tu Propio Documento

1. Crea un archivo `.md` en la carpeta `ejemplos/`
2. Agrega el frontmatter con tus metadatos
3. Escribe tu contenido usando Markdown
4. Carga el archivo en el visualizador o genera el PDF

## 🔍 Validación y Estadísticas

### Validar Cumplimiento APA

El sistema verifica automáticamente:

- Presencia de portada
- Sección de referencias
- Tipografía correcta (Times New Roman)
- Uso de niveles de encabezado APA

### Ver Estadísticas

Obtén métricas de tu documento:

- Conteo de palabras
- Número de párrafos
- Páginas estimadas (250 palabras/página)
- Cantidad de referencias
- Caracteres con/sin espacios

## 📚 Requisitos Técnicos

- **Node.js**: v18 o superior
- **npm**: v9 o superior
- **Navegador**: Chrome, Edge, Firefox (últimas versiones)

## 🏗️ Arquitectura del Sistema

### Flujo de Procesamiento

```
┌─────────────────┐
│  archivo.md     │  ← Documento en Markdown + YAML frontmatter
│  + metadatos    │
└────────┬────────┘
         │
         ▼
┌─────────────────┐
│ style-manager   │  ← Selecciona estilo académico
│                 │     (APA, IEEE, Vancouver, etc.)
└────────┬────────┘
         │
         ▼
┌─────────────────┐
│ [estilo].       │  ← Convierte Markdown → HTML
│ processor.js    │     Aplica reglas específicas del estilo
└────────┬────────┘
         │
         ▼
┌─────────────────┐
│ [estilo].css    │  ← Aplica estilos visuales
│                 │     (márgenes, tipografía, niveles)
└────────┬────────┘
         │
    ┌────┴────┐
    │         │
    ▼         ▼
┌────────┐  ┌───────────┐
│Browser │  │Puppeteer  │  ← Renderizado
│Ctrl+P  │  │build.js   │
└───┬────┘  └─────┬─────┘
    │             │
    └──────┬──────┘
           ▼
    ┌─────────────┐
    │ Documento   │
    │ .pdf/.docx  │  ← Salida final con formato académico
    └─────────────┘
```

### Tecnologías Utilizadas

| Componente          | Tecnología           | Propósito                                 |
| ------------------- | -------------------- | ----------------------------------------- |
| **Runtime**         | Node.js (ES Modules) | Entorno de ejecución                      |
| **Parsing**         | marked.js            | Conversión Markdown → HTML                |
| **Metadatos**       | js-yaml              | Procesamiento YAML frontmatter            |
| **PDF Generation**  | Puppeteer            | Renderizado HTML → PDF                    |
| **Word Generation** | docx.js              | Generación de documentos .docx            |
| **Web Server**      | Express.js           | API REST y servidor estático              |
| **Styling**         | CSS3                 | Estilos académicos y reglas de impresión  |
| **Validation**      | Custom JS            | Verificación de cumplimiento de normas    |

### Módulos Principales

#### 1. Style Manager (`src/style-manager.js`)
- Gestor central de estilos académicos
- Carga configuraciones dinámicamente
- Proporciona información de cada estilo

#### 2. Procesadores (`src/*.processor.js`)
- Transforman HTML según reglas específicas
- Aplican niveles de encabezado
- Formatean citas y referencias
- Detectan secciones especiales

#### 3. Generadores
- **build.js**: PDF de alta calidad vía Puppeteer
- **build-word.js**: Documentos Word editables

#### 4. Servidor (`src/server.js`)
- API REST para exportación
- Servidor de archivos estáticos
- Endpoint de salud y estado

## 🤝 Contribuir

1. Haz fork del repositorio
2. Crea una rama para tu feature (`git checkout -b feature/mejora`)
3. Commit tus cambios (`git commit -am 'Agregar nueva característica'`)
4. Push a la rama (`git push origin feature/mejora`)
5. Abre un Pull Request

## 📖 Recursos Adicionales

### Documentación del Proyecto

| Documento                    | Descripción                                         |
| ---------------------------- | --------------------------------------------------- |
| `README.md`                  | Este archivo - Documentación principal              |
| `QUICKSTART.md`              | Guía de inicio rápido (3 pasos)                     |
| `IMPLEMENTATION.md`          | Resumen de implementación y estado                  |
| `doc/REQUERIMENT.md`         | Especificaciones técnicas completas                 |
| `doc/ESTILOS-ACADEMICOS.md`  | Guía detallada de los 7 estilos soportados          |
| `doc/COMANDOS.md`            | Referencia completa de comandos                     |
| `doc/ESTRATEGIA-TESIS.md`    | Manejo de documentos tipo tesis                     |
| `doc/EXPORTACION-WORD.md`    | Guía de exportación a Word                          |
| `doc/PARIDAD-PDF-WORD.md`    | Comparación entre formatos PDF y Word               |
| `doc/SALTOS-PAGINA.md`       | Sistema de saltos de página inteligentes            |
| `doc/OPTIMIZACION-PAGINAS.md`| Optimización para evitar páginas en blanco          |
| `doc/MEJORAS-WORD.md`        | Mejoras implementadas en exportación Word           |
| `doc/MEJORAS-TESIS.md`       | Mejoras para documentos tipo tesis                  |

### Manuales de Estilos Académicos

- [Manual APA 7ma Edición](https://apastyle.apa.org/) - American Psychological Association
- [IEEE Author Center](https://ieeeauthorcenter.ieee.org/) - Institute of Electrical and Electronics Engineers
- [Vancouver Style](https://www.nlm.nih.gov/bsd/uniform_requirements.html) - International Committee of Medical Journal Editors
- [MLA Handbook](https://www.mla.org/MLA-Style) - Modern Language Association
- [Chicago Manual of Style](https://www.chicagomanualofstyle.org/) - University of Chicago Press
- [Harvard Referencing](https://www.citethisforme.com/harvard-referencing) - Harvard Citation Guide
- [AMA Manual of Style](https://www.amamanualofstyle.com/) - American Medical Association

### Herramientas y Librerías

- [Guía de Markdown](https://www.markdownguide.org/) - Sintaxis Markdown completa
- [Documentación de Marked.js](https://marked.js.org/) - Parser de Markdown
- [Puppeteer Documentation](https://pptr.dev/) - Automatización de Chrome
- [docx.js Documentation](https://docx.js.org/) - Generación de documentos Word
- [Express.js Guide](https://expressjs.com/) - Framework web
- [js-yaml Documentation](https://github.com/nodeca/js-yaml) - Parser YAML

## 📄 Licencia

MIT License - Ver archivo LICENSE para más detalles

## 💡 Tips y Mejores Prácticas

### Para Documentos Largos

- Usa saltos de página con `---` en una línea separada
- También puedes usar `<div class="page-break"></div>` directamente
- Agrupa secciones relacionadas bajo encabezados apropiados
- Mantén párrafos entre 3-5 oraciones

### Para Tablas

- Usa formato Markdown estándar
- Agrega títulos descriptivos con caption
- Las tablas se formatean automáticamente según el estilo académico
- En IEEE, las tablas usan numeración romana (TABLE I, TABLE II)

### Para Imágenes y Figuras

- Usa `![Descripción](ruta/imagen.png)`
- Las imágenes se centran automáticamente
- Agrega leyendas descriptivas
- La numeración es automática según el estilo

### Para Citas

- **APA, MLA, Harvard**: Formato (Autor, Año)
- **IEEE, Vancouver, AMA**: Numeración [1], (1) o superíndice¹
- **Chicago**: Notas al pie con superíndice
- Citas largas (>40 palabras): usa blockquote `>`
- Incluye número de página cuando sea relevante

### Selección de Estilo Académico

| Disciplina                | Estilo Recomendado |
| ------------------------- | ------------------ |
| Psicología, Educación     | **APA 7**          |
| Ingeniería, Tecnología    | **IEEE**           |
| Medicina, Biomedicina     | **Vancouver**      |
| Literatura, Artes         | **MLA**            |
| Historia                  | **Chicago**        |
| Negocios, Economía        | **Harvard**        |
| Medicina Clínica          | **AMA**            |

### Optimización de PDF vs Word

- **PDF**: Usa `npm run build` para documentos finales no editables
- **Word**: Usa `npm run build:word` para documentos que requieran revisión
- Ambos formatos mantienen **paridad completa** en estilos y formato
- Word permite edición posterior sin perder formato

### Documentos Tipo Tesis

El sistema detecta automáticamente secciones especiales:

- **Dedicatoria**: Se formatea centrada sin sangría
- **Agradecimientos**: Sin sangría, formato especial
- **Tabla de Contenido**: Generación automática de índice
- **Índice de Figuras/Tablas**: Detección automática
- **Portadas Institucionales**: Soporte para formatos personalizados

## ❓ Solución de Problemas

**El PDF no se genera:**

- Verifica que Node.js esté instalado: `node --version`
- Reinstala dependencias: `npm install`
- Verifica que el archivo .md exista

**Los estilos no se aplican:**

- Asegúrate de que `styles/apa.css` exista
- Limpia caché del navegador (Ctrl+Shift+R)
- Verifica la consola del navegador para errores

**El running head no aparece:**

- Agrega `runningHead: TEXTO` en el frontmatter
- El running head debe tener máximo 50 caracteres
- Se mostrará en mayúsculas automáticamente

## 🎓 Créditos y Reconocimientos

Sistema desarrollado basado en las normas académicas publicadas por:

- **American Psychological Association** - APA 7ma Edición
- **Institute of Electrical and Electronics Engineers** - IEEE Style
- **International Committee of Medical Journal Editors** - Vancouver Style
- **Modern Language Association** - MLA Handbook
- **University of Chicago Press** - Chicago Manual of Style
- **Harvard University** - Harvard Referencing System
- **American Medical Association** - AMA Manual of Style

### Tecnologías de Código Abierto

Agradecimiento especial a las siguientes bibliotecas y herramientas:

- [marked.js](https://marked.js.org/) - Excelente parser de Markdown
- [Puppeteer](https://pptr.dev/) - Automatización de Chrome para PDF
- [docx.js](https://docx.js.org/) - Generación de documentos Word
- [Express.js](https://expressjs.com/) - Framework web minimalista
- [js-yaml](https://github.com/nodeca/js-yaml) - Parser YAML para frontmatter

---

## 📊 Resumen Ejecutivo del Proyecto

### Estado del Proyecto

✅ **COMPLETO Y FUNCIONAL** - Listo para uso académico profesional

### Métricas del Sistema

- **Estilos Académicos**: 7 formatos completos
- **Formatos de Salida**: PDF + Word (.docx)
- **Archivos de Código**: 60+ archivos
- **Líneas de Código**: ~8,000 líneas
- **Documentación**: 14 documentos técnicos
- **Ejemplos**: 5 documentos de demostración

### Funcionalidades Principales

1. ✅ Conversión Markdown → PDF/Word
2. ✅ 7 estilos académicos profesionales
3. ✅ Interfaz web interactiva
4. ✅ CLI para generación automática
5. ✅ Validación de cumplimiento de normas
6. ✅ Soporte completo para tesis
7. ✅ Optimización inteligente de páginas
8. ✅ Exportación dual (PDF + Word)

### Casos de Uso

- 📝 **Estudiantes**: Tesis, trabajos de grado, artículos académicos
- 👨‍🏫 **Profesores**: Materiales de curso, publicaciones
- 🔬 **Investigadores**: Papers, reportes científicos
- 🏢 **Instituciones**: Documentación estandarizada

---

**¿Necesitas ayuda?** Abre un issue en el repositorio o consulta la documentación en `doc/`

**Última actualización**: 14 de noviembre de 2025
