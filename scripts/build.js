const fs = require('fs');
const path = require('path');
const { exec } = require('child_process');
const { promisify } = require('util');

const execAsync = promisify(exec);

const DIAGRAMS_DIR = path.join(__dirname, '..', 'diagrams');
const OUTPUT_SVG_DIR = path.join(__dirname, '..', 'output', 'svg');
const OUTPUT_PNG_DIR = path.join(__dirname, '..', 'output', 'png');

async function buildDiagrams() {
  console.log('🚀 Building Mermaid diagrams...\n');

  // Ensure output directories exist
  [OUTPUT_SVG_DIR, OUTPUT_PNG_DIR].forEach(dir => {
    if (!fs.existsSync(dir)) {
      fs.mkdirSync(dir, { recursive: true });
    }
  });

  // Get all .mmd files
  const files = fs.readdirSync(DIAGRAMS_DIR)
    .filter(file => file.endsWith('.mmd'));

  if (files.length === 0) {
    console.log('⚠️  No .mmd files found in diagrams directory');
    return;
  }

  console.log(`Found ${files.length} diagram(s) to build:\n`);

  for (const file of files) {
    const inputPath = path.join(DIAGRAMS_DIR, file);
    const baseName = path.basename(file, '.mmd');
    const outputSvgPath = path.join(OUTPUT_SVG_DIR, `${baseName}.svg`);
    const outputPngPath = path.join(OUTPUT_PNG_DIR, `${baseName}.png`);

    try {
      console.log(`📊 Processing: ${file}`);
      
      // Generate SVG
      await execAsync(`npx mmdc -i "${inputPath}" -o "${outputSvgPath}"`);
      console.log(`   ✅ SVG: output/svg/${baseName}.svg`);

      // Generate PNG
      await execAsync(`npx mmdc -i "${inputPath}" -o "${outputPngPath}"`);
      console.log(`   ✅ PNG: output/png/${baseName}.png`);
      
    } catch (error) {
      console.error(`   ❌ Error processing ${file}:`, error.message);
    }
    console.log('');
  }

  console.log('✨ Build complete!\n');
}

buildDiagrams().catch(console.error);
