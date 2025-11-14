# 📐 Guía de Estilos Académicos

Este sistema soporta múltiples estilos de citación académica para adaptarse a diferentes disciplinas y publicaciones.

## 🎯 Estilos Disponibles

### 1. **APA 7** (American Psychological Association)

- **Disciplinas**: Psicología, Educación, Ciencias Sociales
- **Formato de citas**: (Autor, Año)
- **Referencias**: Alfabético por apellido
- **Ejemplo**: Smith (2023) demostró que...
- **Referencia**: Smith, J. (2023). _Título del artículo_. Revista, 10(2), 123-145.

### 2. **IEEE** (Institute of Electrical and Electronics Engineers)

- **Disciplinas**: Ingeniería, Tecnología, Ciencias de la Computación
- **Formato de citas**: [1], [2], [3]
- **Referencias**: Numérico por orden de aparición
- **Layout**: Dos columnas
- **Ejemplo**: Los resultados muestran mejoras significativas [1], [2].
- **Referencia**: [1] J. Smith, "Machine Learning Approaches," _IEEE Trans._, vol. 10, no. 2, pp. 123-145, 2023.

### 3. **Vancouver**

- **Disciplinas**: Medicina, Biomedicina, Ciencias de la Salud
- **Formato de citas**: (1), (2), (3) o superíndice¹
- **Referencias**: Numérico por orden de aparición
- **Ejemplo**: Estudios recientes (1,2) demuestran...
- **Referencia**: 1. Smith J, Doe J. Medical advances. Lancet. 2023;10(2):123-45.

### 4. **MLA** (Modern Language Association)

- **Disciplinas**: Literatura, Humanidades, Artes
- **Formato de citas**: (Autor página)
- **Referencias**: Alfabético sin números
- **Ejemplo**: Como afirma Smith, "la literatura moderna..." (45).
- **Referencia**: Smith, John. _Title of Book_. Publisher, 2023.

### 5. **Chicago**

- **Disciplinas**: Historia, Humanidades
- **Formato de citas**: Notas al pie con números superíndice
- **Referencias**: Bibliografía alfabética
- **Ejemplo**: Según Smith¹, los eventos históricos...
- **Nota al pie**: 1. John Smith, _Title of Book_ (Chicago: Publisher, 2023), 45.

### 6. **Harvard**

- **Disciplinas**: Ciencias, Negocios, Economía
- **Formato de citas**: (Autor Año)
- **Referencias**: Alfabético
- **Ejemplo**: Investigaciones previas (Smith 2023) sugieren...
- **Referencia**: Smith, J. 2023. Title of article. _Journal_, 10(2), pp. 123-145.

### 7. **AMA** (American Medical Association)

- **Disciplinas**: Medicina, Investigación Clínica
- **Formato de citas**: Superíndice numérico
- **Referencias**: Numérico por orden de aparición
- **Ejemplo**: Múltiples estudios¹⁻³ han confirmado...
- **Referencia**: 1. Smith J, Doe J. Medical research findings. JAMA. 2023;10(2):123-145.

---

## 📊 Tabla Comparativa

| Estilo        | Disciplina Principal    | Citas        | Referencias | Headings        | Columnas |
| ------------- | ----------------------- | ------------ | ----------- | --------------- | -------- |
| **APA 7**     | Psicología, Educación   | (Autor, Año) | Alfabético  | Niveles 1-5     | 1        |
| **IEEE**      | Ingeniería, Tecnología  | [1], [2]     | Numérico    | Romanos (I, II) | 2        |
| **Vancouver** | Medicina                | (1), (2)     | Numérico    | Numérico        | 1        |
| **MLA**       | Literatura, Humanidades | (Autor pág)  | Alfabético  | Sin números     | 1        |
| **Chicago**   | Historia                | Notas¹       | Alfabético  | Numérico        | 1        |
| **Harvard**   | Ciencias, Negocios      | (Autor Año)  | Alfabético  | Numérico        | 1        |
| **AMA**       | Medicina Clínica        | Superíndice¹ | Numérico    | Numérico        | 1        |

---

## 🚀 Uso desde la Línea de Comandos

### Generar PDF con estilo específico

```bash
# APA 7 (por defecto)
node src/build.js ejemplos/ejemplo.md

# IEEE
node src/build.js ejemplos/ejemplo-ieee.md --style=ieee

# Vancouver
node src/build.js ejemplos/ejemplo.md --style=vancouver

# MLA
node src/build.js ejemplos/ejemplo.md --style=mla

# Chicago
node src/build.js ejemplos/ejemplo.md --style=chicago

# Harvard
node src/build.js ejemplos/ejemplo.md --style=harvard

# AMA
node src/build.js ejemplos/ejemplo.md --style=ama
```

### Ver estilos disponibles

```bash
node src/build.js --help
```

---

## 🌐 Uso desde la Interfaz Web

1. **Iniciar el servidor**:

   ```bash
   npm start
   ```

2. **Abrir navegador**: http://localhost:3000

3. **Seleccionar estilo**:
   - Usa el dropdown "📐 Estilo de Citación" en el panel de controles
   - Opciones: APA 7, IEEE, Vancouver, MLA, Chicago, Harvard, AMA

4. **Cargar documento**: Click en "📂 Cargar Markdown"

5. **Exportar**:
   - **PDF**: Click en "🖨️ Imprimir / PDF"
   - **Word**: Click en "📝 Exportar a Word"

---

## 📝 Formato de Referencias en Markdown

### APA 7

```markdown
## Referencias

Smith, J. (2023). _Título del artículo_. Revista de Psicología, 10(2), 123-145.

Doe, J., & Johnson, M. (2022). _Libro de ejemplo_. Editorial Académica.
```

### IEEE

```markdown
## Referencias

[Smith2023] J. Smith, "Machine Learning Approaches for Network Traffic Classification,"
IEEE Transactions on Neural Networks, vol. 10, no. 2, pp. 123-145, 2023.

[Johnson2022] M. Johnson and R. Williams, "Deep Learning in Computer Vision,"
in Proc. IEEE Conf. Computer Vision, 2022, pp. 45-52.
```

En el texto: `[Smith2023]` se convierte automáticamente en `[1]`

### Vancouver

```markdown
## Referencias

1. Smith J, Doe J. Medical advances in cardiology. Lancet. 2023;10(2):123-45.

2. Johnson M, Williams R. Clinical trials methodology. N Engl J Med. 2022;15(3):234-56.
```

### MLA

```markdown
## Works Cited

Smith, John. _The Modern Novel: A Study_. Academic Press, 2023.

Doe, Jane, and Mary Johnson. "Contemporary Poetry Analysis." _Literary Review_,
vol. 45, no. 2, 2022, pp. 123-145.
```

### Chicago

```markdown
## Bibliografía

Smith, John. _The History of Europe_. Chicago: University of Chicago Press, 2023.

Doe, Jane, and Robert Johnson. "Medieval Architecture." _Journal of History_ 10,
no. 2 (2022): 123-145.
```

### Harvard

```markdown
## References

Smith, J. 2023. The impact of climate change on biodiversity. _Nature_, 10(2),
pp. 123-145.

Doe, J. and Johnson, M. 2022. _Environmental Economics_. London: Academic Publishers.
```

### AMA

```markdown
## References

1. Smith J, Doe J. Advances in surgical techniques. JAMA. 2023;10(2):123-145.

2. Johnson M, Williams R. Clinical outcomes in pediatric care. Pediatrics.
   2022;15(3):234-256.
```

---

## 🎨 Características Especiales por Estilo

### IEEE

- **Layout de dos columnas**: El título, autores y abstract abarcan ambas columnas
- **Numeración de secciones**: Números romanos (I, II, III) para secciones principales
- **Subsecciones**: Letras mayúsculas (A, B, C)
- **Tablas**: "TABLE I", "TABLE II" (números romanos)
- **Figuras**: "Fig. 1", "Fig. 2" (números arábigos)
- **Referencias**: Numeradas automáticamente por orden de aparición

### APA 7

- **Running head**: Encabezado abreviado en cada página
- **Niveles de encabezado**: 5 niveles con formato específico
- **Doble espacio**: Interlineado 2.0
- **Abstract**: Máximo 250 palabras
- **Keywords**: Palabras clave en itálica

### Vancouver

- **Referencias numeradas**: En orden de aparición en el texto
- **Abreviaturas**: Nombres de revistas abreviados según PubMed
- **Citas múltiples**: (1-3) o (1,5,7)

---

## 🔄 Conversión entre Estilos

El sistema permite convertir el mismo documento entre diferentes estilos:

```bash
# Convertir de APA a IEEE
node src/build.js mi-documento.md --style=ieee

# Convertir a Vancouver
node src/build.js mi-documento.md --style=vancouver
```

**Nota**: Las referencias deben estar en el formato correcto para cada estilo.
Para mejores resultados, escribe las referencias en el formato del estilo objetivo.

---

## 📚 Recursos Adicionales

### Guías Oficiales

- **APA**: https://apastyle.apa.org/
- **IEEE**: https://ieeeauthorcenter.ieee.org/
- **Vancouver**: https://www.nlm.nih.gov/bsd/uniform_requirements.html
- **MLA**: https://style.mla.org/
- **Chicago**: https://www.chicagomanualofstyle.org/
- **AMA**: https://www.amamanualofstyle.com/

### Ejemplos

- Ver `/ejemplos/ejemplo.md` (APA)
- Ver `/ejemplos/ejemplo-ieee.md` (IEEE)

---

## 🐛 Solución de Problemas

### El estilo no se aplica correctamente

- Verifica que el archivo CSS existe en `/styles/<estilo>.css`
- Verifica que el procesador existe en `/src/<estilo>.processor.js`
- Usa `node src/build.js --help` para ver estilos disponibles

### Referencias no se numeran (IEEE/Vancouver/AMA)

- Verifica que las referencias están en formato `[Autor2023]`
- El procesador las convertirá automáticamente a números

### Error al exportar a Word

- Verifica que el servidor está corriendo: `npm start`
- Revisa la consola del navegador para errores
- Verifica que el archivo temporal se puede crear en `/temp`

---

## 💡 Mejores Prácticas

1. **Elige el estilo correcto**: Usa APA para psicología, IEEE para ingeniería, etc.
2. **Consistencia**: Mantén el mismo estilo en todo el documento
3. **Referencias completas**: Incluye toda la información requerida por el estilo
4. **Valida antes de enviar**: Usa las guías oficiales para verificación final
5. **Metadata**: Incluye título, autor, afiliación en el frontmatter YAML

---

## 🔧 Desarrollo: Agregar Nuevo Estilo

Para agregar un nuevo estilo académico:

1. **Crear configuración**: `/config/<estilo>.config.js`
2. **Crear CSS**: `/styles/<estilo>.css`
3. **Crear procesador**: `/src/<estilo>.processor.js`
4. **Registrar en style-manager**: Agregar a `SUPPORTED_STYLES` en `/src/style-manager.js`
5. **Crear ejemplo**: `/ejemplos/ejemplo-<estilo>.md`
6. **Probar**: `node src/build.js ejemplos/ejemplo-<estilo>.md --style=<estilo>`

---

**Versión**: 1.0.0  
**Última actualización**: Diciembre 2024
