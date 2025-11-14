# 📄 Exportación a Microsoft Word (.docx)

## 🎯 Descripción

El sistema ahora permite exportar documentos Markdown a formato Microsoft Word (.docx) manteniendo el formato APA 7.

---

## 🚀 Uso

### Comando Básico

```powershell
npm run build:word ejemplos/ejemplo.md
```

### Especificar Archivo de Salida

```powershell
npm run build:word ejemplos/ejemplo.md output/documento.docx
```

### Desde Node.js

```javascript
import { generateWord } from './src/build-word.js';

await generateWord('ejemplos/ejemplo.md', 'output/documento.docx');
```

---

## ✨ Características

### ✅ Formato APA 7

- **Fuente**: Times New Roman 12pt
- **Márgenes**: 2.54 cm (1 pulgada) en todos los lados
- **Interlineado**: Doble espacio (line-height: 2)
- **Sangría**: Primera línea 1.27 cm (0.5 pulgadas)

### ✅ Elementos Soportados

#### Encabezados (5 niveles)

```markdown
# Nivel 1 (Centrado, Negrita)
## Nivel 2 (Izquierda, Negrita)
### Nivel 3 (Izquierda, Negrita, Cursiva)
#### Nivel 4 (Sangrado, Negrita)
##### Nivel 5 (Sangrado, Negrita, Cursiva)
```

#### Formato Inline

```markdown
**Texto en negrita**
*Texto en cursiva*
***Texto en negrita y cursiva***
```

#### Listas

```markdown
- Lista con viñetas
- Segundo elemento
  - Sub-elemento

1. Lista numerada
2. Segundo elemento
   1. Sub-elemento
```

#### Saltos de Página

```markdown
---
```

Genera un salto de página en el documento Word.

#### Bloques de Código

````markdown
```javascript
const ejemplo = "código";
```
````

---

## 📋 Portada Automática

Si incluyes metadatos YAML, se genera automáticamente la portada:

```yaml
---
title: Título del Documento
author: Nombre del Autor
affiliation: Universidad o Institución
course: Nombre del Curso
instructor: Nombre del Instructor
date: 15 de enero de 2025
---
```

**Resultado en Word:**
- Título centrado con espaciado superior
- Autor
- Afiliación
- Curso
- Instructor
- Fecha
- Salto de página automático

---

## 🎨 Estilos Aplicados

### Estilos de Párrafo

| Elemento | Fuente | Tamaño | Alineación | Espaciado |
|----------|--------|--------|------------|-----------|
| **Normal** | Times New Roman | 12pt | Izquierda | Doble |
| **Heading 1** | Times New Roman | 12pt | Centrado | Antes: 400pt, Después: 200pt |
| **Heading 2** | Times New Roman | 12pt | Izquierda | Antes: 300pt, Después: 150pt |
| **Code** | Courier New | 10pt | Izquierda | Antes: 100pt, Después: 100pt |

### Formato de Caracteres

- **Negrita**: `**texto**`
- **Cursiva**: `*texto*`
- **Negrita + Cursiva**: `***texto***`

---

## 📊 Comparación PDF vs Word

| Característica | PDF | Word |
|----------------|-----|------|
| **Tamaño archivo** | ~145 KB | ~15 KB |
| **Editable** | ❌ No | ✅ Sí |
| **Formato fijo** | ✅ Sí | ❌ No (puede variar) |
| **Compatibilidad** | Universal | Requiere MS Word / LibreOffice |
| **Saltos de página** | Exactos | Dinámicos |
| **Portabilidad** | ✅ Alta | ⚠️ Media |
| **Uso recomendado** | Entrega final | Edición / Revisión |

---

## 🔧 Procesamiento Interno

### Flujo de Conversión

```
Markdown (.md)
    ↓
Extraer metadatos YAML
    ↓
Parsear contenido Markdown
    ↓
Convertir a elementos Word
    ↓
    ├── Encabezados → HeadingLevel
    ├── Párrafos → Paragraph
    ├── Listas → Bullet/Numbered
    ├── Formato inline → TextRun (bold/italic)
    └── Código → Paragraph (style: Code)
    ↓
Aplicar estilos APA
    ↓
Generar archivo .docx
```

### Librería Utilizada

**docx** (npm package)
- Versión: 9.5.1
- Licencia: MIT
- Documentación: https://docx.js.org/

---

## 💡 Ejemplos

### Ejemplo 1: Artículo Académico

```powershell
npm run build:word ejemplos/ejemplo.md
```

**Resultado**: `ejemplos/ejemplo.docx` (~14 KB)

### Ejemplo 2: Tesis

```powershell
npm run build:word ejemplos/ejemplo2.md
```

**Resultado**: `ejemplos/ejemplo2.docx` con:
- Portada institucional
- Dedicatoria
- Agradecimientos
- Tabla de contenido
- Índices
- Contenido principal

---

## 📝 Recomendaciones

### Para Mejor Compatibilidad

1. **Usa encabezados estándar**: # ## ### (evita HTML)
2. **Formato simple**: Prefiere Markdown sobre HTML
3. **Listas consistentes**: Usa `-` o `*` para viñetas
4. **Saltos de página**: Solo `---` en línea separada

### Para Edición Posterior

1. **Abrir en Word**: El formato se mantiene
2. **Ajustar manualmente**:
   - Números de página
   - Encabezados/pies
   - Tabla de contenido automática
3. **Revisar saltos**: Pueden variar según el contenido

---

## ⚠️ Limitaciones Actuales

1. **Tablas complejas**: Soporte básico
2. **Imágenes**: No implementadas aún
3. **Citas bibliográficas**: Formato manual
4. **Running head**: No incluido automáticamente
5. **Numeración de páginas**: Requiere configuración manual en Word

---

## 🚀 Roadmap

### Próximas Mejoras

- [ ] Soporte para imágenes
- [ ] Tablas complejas con merge de celdas
- [ ] Generación automática de tabla de contenido
- [ ] Numeración de páginas automática
- [ ] Running head en encabezado
- [ ] Estilos para secciones de tesis (dedicatoria, etc.)
- [ ] Exportación a otros formatos (ODT, RTF)

---

## 📚 Recursos

- [Documentación de docx](https://docx.js.org/)
- [Normas APA 7](https://apastyle.apa.org/)
- [Formato Word APA](https://apastyle.apa.org/style-grammar-guidelines/paper-format)

---

## 🐛 Solución de Problemas

### Error: "Cannot find module 'docx'"

**Solución:**
```powershell
npm install docx --save
```

### El formato no se ve igual en Word

**Causa**: Word puede ajustar el formato según la versión y configuración.

**Solución**:
1. Abrir el documento en Word
2. Ir a Diseño → Márgenes → Personalizar
3. Configurar 2.54 cm en todos los lados
4. Verificar fuente Times New Roman 12pt

### Saltos de página en lugares incorrectos

**Causa**: Word ajusta saltos según el contenido.

**Solución**:
1. Usar `---` solo donde realmente necesites saltos
2. Revisar y ajustar manualmente en Word si es necesario

---

*Documentación actualizada: 13 de noviembre de 2025*
