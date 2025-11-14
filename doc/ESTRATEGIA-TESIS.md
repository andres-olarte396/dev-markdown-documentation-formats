# 📋 Estrategia para Portadas y Dedicatorias - Documentos Académicos Especiales

## 🎯 Problema Identificado

El sistema actual genera portadas APA estándar desde metadatos YAML, pero documentos como **tesis, trabajos de grado y monografías** requieren:

1. **Portada personalizada** con formato institucional
2. **Dedicatoria** en página separada
3. **Agradecimientos** en página separada
4. **Índices** (contenido, figuras, tablas, anexos)
5. **Múltiples autores** y roles (autor, asesor, etc.)

---

## 🔧 Solución Propuesta: Sistema Híbrido

### Opción 1: Portada Manual en Markdown + Metadatos Mínimos

**Ventaja:** Control total del diseño  
**Desventaja:** Requiere más trabajo manual

#### Estructura Recomendada:

```markdown
---
title: Título del Trabajo
documentType: tesis  # Activa modo especial
university: Universidad Tecnológica de Pereira
program: Maestría en Educación
year: 2017
runningHead: TÍTULO CORTO
useCustomTitlePage: true  # No genera portada automática
---

# TÍTULO COMPLETO DEL TRABAJO EN MAYÚSCULAS

**Autoras:**  
Elisabeth Catalina Gómez Restrepo  
María del Pilar Cardona Bustos

**Asesora:**  
Martha Cecilia Gutiérrez Giraldo, Doctora

**Trabajo de investigación como requisito para optar al título de:**  
Magíster en Educación

**Universidad Tecnológica de Pereira**  
**Maestría en Educación**  
**2017**

---

## Dedicatoria

**Catalina Gómez R.:**  
Texto de dedicatoria...

**María del Pilar Cardona B.:**  
Texto de dedicatoria...

---

## Agradecimientos

Texto de agradecimientos...

---

## Tabla de Contenido

(Contenido del índice)

---

## Introducción

(Comienza el documento principal)
```

---

### Opción 2: Metadatos Extendidos + Generación Automática

**Ventaja:** Automatización  
**Desventaja:** Menos flexibilidad visual

#### Nuevo esquema de metadatos:

```yaml
---
# Tipo de documento
documentType: tesis  # tesis | monografía | trabajo-grado | artículo-apa

# Portada para Tesis
title: |
  EL RECONOCIMIENTO DE LA DIVERSIDAD ÉTNICA EN UNA PROPUESTA 
  DIDÁCTICA BASADA EN PROBLEMAS SOCIALMENTE RELEVANTES
subtitle: En estudiantes de grado cuarto de primaria

authors:
  - name: Elisabeth Catalina Gómez Restrepo
    role: Autora
  - name: María del Pilar Cardona Bustos
    role: Autora

advisors:
  - name: Martha Cecilia Gutiérrez Giraldo
    title: Doctora

degree: Magíster en Educación
university: Universidad Tecnológica de Pereira
faculty: Maestría en Educación
year: 2017
city: Pereira

# Secciones preliminares
dedication: |
  **Catalina Gómez R.:**
  A Dios por guiarme e iluminarme...
  
  **María del Pilar Cardona B.:**
  A Dios por ser mi guía...

acknowledgments: |
  Agradecemos a nuestra asesora Martha Cecilia Gutiérrez...

# Configuración APA
runningHead: DIVERSIDAD ÉTNICA
---
```

---

## 📐 Implementación Técnica

### 1. Nuevos Estilos CSS para Tesis

```css
/* Portada de Tesis */
.thesis-title-page {
  page-break-after: always;
  text-align: center;
  padding: 0;
}

.thesis-title-page .main-title {
  font-size: 14pt;
  font-weight: bold;
  text-transform: uppercase;
  margin-top: 8cm;
  margin-bottom: 3cm;
  line-height: 1.8;
}

.thesis-title-page .authors,
.thesis-title-page .advisor {
  font-size: 12pt;
  margin-bottom: 2cm;
  text-align: center;
}

.thesis-title-page .authors strong,
.thesis-title-page .advisor strong {
  display: block;
  margin-bottom: 0.5cm;
}

.thesis-title-page .degree-info {
  font-size: 12pt;
  font-weight: bold;
  margin-top: 3cm;
}

.thesis-title-page .university,
.thesis-title-page .faculty,
.thesis-title-page .year {
  font-weight: bold;
  margin: 0.3cm 0;
}

/* Dedicatoria */
.dedication-page {
  page-break-after: always;
  page-break-before: always;
}

.dedication-page h2 {
  text-align: center;
  font-weight: bold;
  margin-bottom: 2cm;
}

.dedication-page p {
  text-align: justify;
  margin-bottom: 1.5cm;
}

.dedication-page strong {
  display: block;
  margin-bottom: 0.5cm;
  font-weight: bold;
}

/* Agradecimientos */
.acknowledgments-page {
  page-break-after: always;
  page-break-before: always;
}

.acknowledgments-page h2 {
  text-align: center;
  font-weight: bold;
  margin-bottom: 2cm;
}

.acknowledgments-page p {
  text-align: justify;
}

/* Tabla de Contenido */
.table-of-contents {
  page-break-after: always;
  page-break-before: always;
}

.table-of-contents h2 {
  text-align: center;
  font-weight: bold;
  margin-bottom: 2cm;
}

.table-of-contents ul {
  list-style: none;
  margin-left: 0;
}

.table-of-contents li {
  margin-bottom: 0.5cm;
}
```

### 2. Procesador para Detectar Secciones Especiales

```javascript
/**
 * Detecta y formatea secciones especiales de tesis
 */
export function processThesisSections(html) {
  let processed = html;
  
  // Detectar y marcar Dedicatoria
  processed = processed.replace(
    /<h2>Dedicatoria<\/h2>([\s\S]*?)(?=<h2|---)/gi,
    '<div class="dedication-page"><h2>Dedicatoria</h2>$1</div>'
  );
  
  // Detectar y marcar Agradecimientos
  processed = processed.replace(
    /<h2>Agradecimientos<\/h2>([\s\S]*?)(?=<h2|---)/gi,
    '<div class="acknowledgments-page"><h2>Agradecimientos</h2>$1</div>'
  );
  
  // Detectar y marcar Tabla de Contenido
  processed = processed.replace(
    /<h2>Tabla de Contenido<\/h2>([\s\S]*?)(?=<h2|---)/gi,
    '<div class="table-of-contents"><h2>Tabla de Contenido</h2>$1</div>'
  );
  
  return processed;
}

/**
 * Genera portada de tesis desde metadatos
 */
export function createThesisTitlePage(metadata) {
  if (metadata.documentType !== 'tesis') return '';
  
  const authors = metadata.authors 
    ? metadata.authors.map(a => `${a.name}`).join('<br>')
    : metadata.author || '';
    
  const advisors = metadata.advisors
    ? metadata.advisors.map(a => `${a.name}, ${a.title || ''}`).join('<br>')
    : metadata.advisor || '';
  
  return `
    <div class="thesis-title-page">
      <div class="main-title">${metadata.title || ''}</div>
      
      ${authors ? `
        <div class="authors">
          <strong>Autoras:</strong><br>
          ${authors}
        </div>
      ` : ''}
      
      ${advisors ? `
        <div class="advisor">
          <strong>Asesora:</strong><br>
          ${advisors}
        </div>
      ` : ''}
      
      ${metadata.degree ? `
        <div class="degree-info">
          Trabajo de investigación como requisito para optar al título de:<br>
          ${metadata.degree}
        </div>
      ` : ''}
      
      ${metadata.university ? `<div class="university">${metadata.university}</div>` : ''}
      ${metadata.faculty ? `<div class="faculty">${metadata.faculty}</div>` : ''}
      ${metadata.year ? `<div class="year">${metadata.year}</div>` : ''}
    </div>
  `;
}
```

---

## 🎨 Plantillas Predefinidas

### Plantilla 1: Tesis de Maestría/Doctorado

```markdown
---
documentType: tesis
title: TÍTULO EN MAYÚSCULAS
authors:
  - name: Autor Principal
  - name: Co-autor
advisors:
  - name: Director/a
    title: Ph.D.
degree: Magíster en [Campo]
university: Nombre Universidad
faculty: Nombre Facultad
year: 2025
---

(Contenido se agrega después)
```

### Plantilla 2: Trabajo de Grado

```markdown
---
documentType: trabajo-grado
title: Título del Trabajo
author: Estudiante
advisor: Asesor
degree: Pregrado en [Carrera]
university: Universidad
year: 2025
---
```

### Plantilla 3: Artículo APA Estándar

```markdown
---
documentType: artículo-apa
title: Título del Artículo
author: Autor
affiliation: Institución
abstract: Resumen...
keywords: palabra1, palabra2
---
```

---

## 🔄 Flujo de Trabajo Recomendado

### Para Tesis/Trabajos de Grado:

1. **Usa portada manual** (Opción 1) para mayor control
2. **Separa secciones con `---`** para saltos de página
3. **Estructura sugerida:**
   ```
   Portada (manual)
   ---
   Dedicatoria
   ---
   Agradecimientos
   ---
   Tabla de Contenido
   ---
   Índice de Figuras
   ---
   Resumen/Abstract
   ---
   Introducción
   (resto del contenido)
   ```

### Para Artículos APA:

1. **Usa metadatos YAML** estándar
2. **Portada automática** funciona perfectamente
3. **Sin dedicatorias ni agradecimientos**

---

## ✅ Plan de Implementación

### Fase 1: Soporte Inmediato (Manual)
- ✅ Usar portada manual en Markdown
- ✅ Usar `---` para saltos de página
- ✅ CSS básico ya está implementado

### Fase 2: Detección Automática (Siguiente Versión)
- [ ] Detectar `## Dedicatoria` y aplicar clase especial
- [ ] Detectar `## Agradecimientos` y aplicar clase especial  
- [ ] Detectar `## Tabla de Contenido` y aplicar clase especial
- [ ] Agregar estilos CSS específicos para tesis

### Fase 3: Metadatos Extendidos (Futura)
- [ ] Soportar `documentType` en frontmatter
- [ ] Generar portadas de tesis automáticamente
- [ ] Plantillas predefinidas por tipo de documento

---

## 📝 Ejemplo Práctico para ejemplo2.md

### Conversión Recomendada:

```markdown
---
title: EL RECONOCIMIENTO DE LA DIVERSIDAD ÉTNICA
documentType: tesis
runningHead: DIVERSIDAD ÉTNICA
useCustomTitlePage: true
---

# EL RECONOCIMIENTO DE LA DIVERSIDAD ÉTNICA EN UNA PROPUESTA DIDÁCTICA BASADA EN PROBLEMAS SOCIALMENTE RELEVANTES EN ESTUDIANTES DE GRADO CUARTO DE PRIMARIA DE UNA INSTITUCIÓN EDUCATIVA RURAL

**Autoras:**  
Elisabeth Catalina Gómez Restrepo  
María del Pilar Cardona Bustos

**Asesora:**  
Martha Cecilia Gutiérrez Giraldo, Doctora

**Trabajo de investigación como requisito para optar al título de:**  
Magíster en Educación

**Universidad Tecnológica de Pereira**  
**Maestría en Educación**  
**2017**

---

## Dedicatoria

**Catalina Gómez R.:**  
A Dios por guiarme e iluminarme en todo momento...

**María del Pilar Cardona B.:**  
A Dios por ser mi guía y protector...

---

## Agradecimientos

Agradecemos a nuestra asesora Martha Cecilia Gutiérrez...

---

(resto del contenido)
```

---

## 🎯 Resumen de la Estrategia

| Aspecto | Solución Inmediata | Solución Futura |
|---------|-------------------|-----------------|
| **Portada Tesis** | Manual en Markdown | Generación automática desde YAML |
| **Dedicatoria** | `## Dedicatoria` + `---` | Detección automática + estilo |
| **Agradecimientos** | `## Agradecimientos` + `---` | Detección automática + estilo |
| **Saltos de Página** | ✅ `---` ya funciona | ✅ Implementado |
| **Formato** | Control manual completo | Plantillas predefinidas |

---

**¿Qué implementamos primero?**

1. ✅ CSS para secciones especiales de tesis
2. ✅ Detección automática de Dedicatoria/Agradecimientos
3. ⏭️ Generación de portadas de tesis desde YAML
4. ⏭️ Plantillas predefinidas

---

*Documento creado: 13 de noviembre de 2025*
