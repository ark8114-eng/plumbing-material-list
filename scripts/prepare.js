// Copies the PDF / Excel libraries into www/lib so the app works fully offline.
const fs = require('fs'), path = require('path');
const files = [
  ['node_modules/jspdf/dist/jspdf.umd.min.js', 'jspdf.umd.min.js'],
  ['node_modules/jspdf-autotable/dist/jspdf.plugin.autotable.min.js', 'jspdf.plugin.autotable.min.js'],
  ['node_modules/xlsx/dist/xlsx.full.min.js', 'xlsx.full.min.js']
];
fs.mkdirSync('www/lib', { recursive: true });
for (const [src, name] of files) {
  if (!fs.existsSync(src)) { console.error('Missing ' + src); process.exit(1); }
  fs.copyFileSync(src, path.join('www/lib', name));
  console.log('copied', name);
}
