/**
 * Servidor web con API para exportación a Word
 * Sirve archivos estáticos y proporciona endpoint para generar documentos Word
 */

import express from 'express';
import { fileURLToPath } from 'url';
import { dirname, join } from 'path';
import fs from 'fs/promises';
import { buildWordDocument } from './build-word.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

const app = express();
const PORT = process.env.PORT || 8080;

// Middleware
app.use(express.json({ limit: '10mb' }));
app.use(express.static(join(__dirname, '../public')));

/**
 * Endpoint para exportar documento a Word
 * POST /api/export-word
 * Body: { markdown: string, filename?: string, style?: string }
 */
app.post('/api/export-word', async (req, res) => {
  try {
    const { markdown, filename = 'documento-temp.md', style = 'apa' } = req.body;
    
    if (!markdown) {
      return res.status(400).json({ error: 'No se proporcionó contenido markdown' });
    }
    
    // Crear archivo temporal con el markdown
    const tempDir = join(__dirname, '../temp');
    await fs.mkdir(tempDir, { recursive: true });
    
    const tempMarkdownPath = join(tempDir, filename);
    const tempWordPath = tempMarkdownPath.replace('.md', '.docx');
    
    // Escribir markdown temporal
    await fs.writeFile(tempMarkdownPath, markdown, 'utf-8');
    
    console.log(`📝 Generando documento Word (${style.toUpperCase()}): ${filename}`);
    
    // Generar documento Word con el estilo especificado
    await buildWordDocument(tempMarkdownPath, tempWordPath, style);
    
    // Leer archivo Word generado
    const wordBuffer = await fs.readFile(tempWordPath);
    
    // Limpiar archivos temporales
    await fs.unlink(tempMarkdownPath);
    await fs.unlink(tempWordPath);
    
    // Enviar archivo Word
    res.setHeader('Content-Type', 'application/vnd.openxmlformats-officedocument.wordprocessingml.document');
    res.setHeader('Content-Disposition', `attachment; filename="documento-${style}.docx"`);
    res.send(wordBuffer);
    
    console.log(`✅ Documento Word enviado correctamente (${style.toUpperCase()})`);
    
  } catch (error) {
    console.error('❌ Error al exportar a Word:', error);
    res.status(500).json({ 
      error: 'Error al generar documento Word',
      message: error.message 
    });
  }
});

/**
 * Endpoint para verificar estado del servidor
 */
app.get('/api/health', (req, res) => {
  res.json({ 
    status: 'ok', 
    message: 'Servidor APA 7 funcionando correctamente',
    features: ['export-word', 'pdf-generation', 'static-files']
  });
});

/**
 * Manejo de rutas no encontradas
 */
app.use((req, res) => {
  res.status(404).json({ error: 'Ruta no encontrada' });
});

/**
 * Iniciar servidor
 */
app.listen(PORT, () => {
  console.log(`
╔═══════════════════════════════════════════════════╗
║  🎓 Servidor APA 7 Markdown to PDF/Word          ║
╠═══════════════════════════════════════════════════╣
║  📍 URL: http://localhost:${PORT}                    ║
║  📝 Exportación a Word: Habilitada               ║
║  🖨️  Generación PDF: Habilitada                   ║
╚═══════════════════════════════════════════════════╝
  `);
  
  console.log(`✅ Servidor escuchando en puerto ${PORT}`);
  console.log(`📂 Sirviendo archivos desde: ${join(__dirname, '../public')}`);
  console.log(`\n🌐 Abre tu navegador en: http://localhost:${PORT}\n`);
});

// Manejo de cierre graceful
process.on('SIGTERM', () => {
  console.log('\n🛑 Cerrando servidor...');
  process.exit(0);
});

process.on('SIGINT', () => {
  console.log('\n🛑 Cerrando servidor...');
  process.exit(0);
});
