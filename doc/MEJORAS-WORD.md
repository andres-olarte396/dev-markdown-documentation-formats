# 🎯 Mejoras Aplicadas al Generador de Word

## 📅 Fecha: 13 de noviembre de 2025

---

## 🎓 Objetivo

Aplicar las mismas reglas de formato implementadas en el generador de PDF al generador de Word (.docx) para mantener consistencia entre ambos formatos.

---

## ✅ Reglas Implementadas

### 1. **Detección de Secciones Especiales de Tesis**

Se implementó la detección automática de secciones especiales que tienen formato diferente:

- **Dedicatoria** - Texto centrado, sin sangría
- **Agradecimientos** - Texto centrado, sin sangría
- **Tabla de Contenido** - Sin sangría en los ítems
- **Índice de Figuras** - Sin sangría en los ítems
- **Índice de Tablas** - Sin sangría en los ítems
- **Índice de Anexos** - Sin sangría en los ítems

**Código:**
```javascript
const specialSections = [
  'Dedicatoria',
  'Agradecimientos',
  'Tabla de Contenido',
  'Índice de Figuras',
  'Lista de Figuras',
  'Índice de Tablas',
  'Lista de Tablas',
  'Índice de Anexos',
  'Lista de Anexos'
];
```

---

### 2. **Sin Sangría Después de Encabezados**

Los párrafos que vienen inmediatamente después de un encabezado NO tienen sangría (regla APA).

**Implementación:**
```javascript
let lastWasHeading = false;

// Al procesar un encabezado
lastWasHeading = true;

// Al procesar un párrafo
const shouldIndent = !lastWasHeading && !inSpecialSection;
```

---

### 3. **Sangría de 1.27 cm en Párrafos Normales**

Todos los párrafos normales del contenido tienen sangría de primera línea de **0.5 pulgadas (1.27 cm)**.

**Código:**
```javascript
indent: shouldIndent ? {
  firstLine: convertInchesToTwip(0.5) // 0.5 pulgadas = 1.27 cm
} : undefined
```

---

### 4. **Detección Automática de Tipo de Documento**

El sistema detecta automáticamente si es:
- **Artículo académico** (con metadatos YAML) → Portada estándar APA
- **Tesis** (con portada institucional manual) → Portada personalizada

**Función:**
```javascript
function detectThesisContent(content) {
  const thesisPatterns = [
    /\*\*Autora?s?\*\*/i,
    /\*\*Asesora?s?\*\*/i,
    /Universidad/i,
    /Maestría/i,
    /Magíster/i,
    /Doctorado/i,
    /Facultad/i,
    /Escuela de/i
  ];
  
  return thesisPatterns.some(pattern => pattern.test(content));
}
```

---

### 5. **Procesamiento de Portada Institucional**

Para documentos tipo tesis, se procesa la portada desde el Markdown hasta el primer `---`:

**Características:**
- Título centrado, negrita, tamaño 13pt
- Todo el contenido centrado
- Salto de página automático al final
- Respeta el formato del autor

**Código:**
```javascript
function createThesisTitlePage(content) {
  const paragraphs = [];
  const lines = content.split('\n');
  
  for (const line of lines) {
    // Procesar título (H1)
    if (line.startsWith('#')) {
      const text = line.replace(/^#+\s*/, '').trim();
      paragraphs.push(new Paragraph({
        children: [new TextRun({ text, bold: true, size: 26 })],
        alignment: AlignmentType.CENTER,
        spacing: { before: 400, after: 400 }
      }));
      continue;
    }
    
    // Procesar otras líneas centradas
    const textRuns = parseInlineFormatting(line);
    paragraphs.push(new Paragraph({
      children: textRuns,
      alignment: AlignmentType.CENTER,
      spacing: { before: 100, after: 100 }
    }));
  }
  
  return paragraphs;
}
```

---

### 6. **Estilos APA Completos para 5 Niveles de Encabezados**

Se implementaron todos los estilos de encabezados según APA 7:

| Nivel | Formato | Alineación | Sangría |
|-------|---------|------------|---------|
| **H1** | Negrita, 12pt | Centrado | - |
| **H2** | Negrita, 12pt | Izquierda | - |
| **H3** | Negrita, Cursiva, 12pt | Izquierda | - |
| **H4** | Negrita, 12pt | Izquierda | 0.5" (1.27cm) |
| **H5** | Negrita, Cursiva, 12pt | Izquierda | 0.5" (1.27cm) |

**Código en estilos:**
```javascript
{
  id: 'Heading3',
  name: 'Heading 3',
  basedOn: 'Normal',
  run: {
    bold: true,
    italics: true,
    size: 24,
    font: 'Times New Roman'
  },
  paragraph: {
    alignment: AlignmentType.LEFT,
    spacing: {
      before: 200,
      after: 100,
      line: 480
    }
  }
}
```

---

### 7. **Doble Espacio Consistente**

Todo el documento mantiene interlineado doble (line-height: 2 = 480 twips).

```javascript
spacing: { line: 480 } // Doble espacio
```

---

### 8. **Alineación Especial en Secciones**

- **Dedicatoria**: Texto centrado
- **Agradecimientos**: Texto centrado
- **Resto del documento**: Texto alineado a la izquierda

**Implementación:**
```javascript
alignment: inSpecialSection && 
  (specialSectionType === 'Dedicatoria' || specialSectionType === 'Agradecimientos')
  ? AlignmentType.CENTER
  : AlignmentType.LEFT
```

---

## 🔧 Corrección de Bugs

### Bug: Script no se ejecutaba

**Problema:** La condición para ejecutar `main()` no funcionaba en Windows.

**Antes:**
```javascript
if (import.meta.url === `file://${process.argv[1]}`) {
  main();
}
```

**Después:**
```javascript
if (process.argv[1] && process.argv[1].endsWith('build-word.js')) {
  main();
}
```

---

## 📊 Resultados

### Archivos Generados

| Archivo | Formato | Tamaño | Descripción |
|---------|---------|--------|-------------|
| **ejemplo.docx** | Word | 11.69 KB | Artículo con YAML |
| **ejemplo2.docx** | Word | 14.66 KB | Tesis con portada institucional |
| **ejemplo2.pdf** | PDF | 144.89 KB | PDF de tesis (referencia) |

### Características Implementadas

✅ Sangría de 1.27 cm en párrafos normales  
✅ Sin sangría después de encabezados  
✅ Sin sangría en secciones especiales  
✅ Detección automática de tipo de documento  
✅ Portada institucional para tesis  
✅ Portada estándar APA para artículos  
✅ 5 niveles de encabezados APA  
✅ Doble espacio consistente  
✅ Alineación centrada en dedicatoria/agradecimientos  
✅ Saltos de página con `---`  

---

## 🎨 Comparación de Formatos

### Párrafos Normales

**PDF:**
```css
p {
  text-indent: 1.27cm;
  line-height: 2;
  font-family: 'Times New Roman', serif;
  font-size: 12pt;
}
```

**Word:**
```javascript
indent: {
  firstLine: convertInchesToTwip(0.5) // 1.27 cm
},
spacing: { line: 480 }, // Doble espacio
```

### Secciones Especiales

**PDF:**
```css
.dedication-page p,
.acknowledgments-page p {
  text-align: center;
  text-indent: 0;
}
```

**Word:**
```javascript
alignment: AlignmentType.CENTER,
indent: undefined // Sin sangría
```

---

## 💡 Ventajas de la Sincronización

1. **Consistencia**: PDF y Word tienen el mismo formato visual
2. **Flexibilidad**: Word permite edición posterior, PDF es final
3. **Compatibilidad**: Ambos formatos usan las mismas reglas APA 7
4. **Automatización**: Detección automática de tipo de documento
5. **Calidad**: Formato profesional en ambos casos

---

## 🚀 Uso

### Generar Word desde Markdown

```powershell
# Artículo académico (con YAML)
npm run build:word ejemplos/ejemplo.md

# Tesis (con portada institucional)
npm run build:word ejemplos/ejemplo2.md

# Especificar salida
npm run build:word input.md output/documento.docx
```

---

## 📝 Notas Técnicas

### Diferencias PDF vs Word

| Aspecto | PDF | Word |
|---------|-----|------|
| **Tamaño** | ~145 KB | ~12-15 KB |
| **Formato fijo** | ✅ Sí | ❌ No |
| **Editable** | ❌ No | ✅ Sí |
| **Saltos de página** | Exactos | Dinámicos |
| **Portabilidad** | ✅ Alta | ⚠️ Media |

### Librería Utilizada

**docx** v9.5.1
- Genera archivos .docx nativos de Microsoft Word
- Compatible con Word 2007+, LibreOffice, Google Docs
- Licencia: MIT

---

## 🔮 Próximos Pasos

- [ ] Implementar tabla de contenido automática en Word
- [ ] Agregar numeración de páginas automática
- [ ] Soporte para running head en Word
- [ ] Implementar referencias con sangría francesa
- [ ] Soporte para imágenes y tablas complejas

---

*Documentación actualizada: 13 de noviembre de 2025*
