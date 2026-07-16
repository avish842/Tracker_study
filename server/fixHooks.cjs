const fs = require('fs');
const path = require('path');
const dir = './src/models';
const files = fs.readdirSync(dir);

let count = 0;
files.forEach(file => {
  if (!file.endsWith('.js')) return;
  const filePath = path.join(dir, file);
  let content = fs.readFileSync(filePath, 'utf8');
  
  const original = content;
  content = content.replace(/pre\(\/\^find\/,\s*function\s*\(\s*next\s*\)\s*\{[\s\S]*?if\s*\(\s*this\.getOptions\(\)\.includeSoftDeleted\s*\)\s*return\s*next\(\);\s*this\.where\(\{\s*isDeleted:\s*\{\s*\$ne:\s*true\s*\}\s*\}\);\s*next\(\);\s*\}\);/g, 
  `pre(/^find/, function () {
  if (this.getOptions() && this.getOptions().includeSoftDeleted) return;
  this.where({ isDeleted: { $ne: true } });
});`);

  if (content !== original) {
    fs.writeFileSync(filePath, content);
    count++;
  }
});
console.log('Fixed Mongoose hooks in ' + count + ' files.');
