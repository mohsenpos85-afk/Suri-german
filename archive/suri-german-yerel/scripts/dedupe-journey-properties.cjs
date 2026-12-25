const fs = require('fs');
const parser = require('@babel/parser');

const file = 'src/App.jsx';
const source = fs.readFileSync(file, 'utf8');
const ast = parser.parse(source, { sourceType: 'module', plugins: ['jsx'] });
const removals = [];

const keyName = property => {
  const key = property?.key;
  if (!key) return undefined;
  if (key.type === 'Identifier' || key.type === 'StringLiteral') return key.name ?? key.value;
  return undefined;
};

const visit = node => {
  if (!node || typeof node !== 'object') return;
  if (node.type === 'ObjectExpression') {
    const lastIndex = new Map();
    node.properties.forEach((property, index) => {
      const key = keyName(property);
      if (key) lastIndex.set(key, index);
    });
    node.properties.forEach((property, index) => {
      const key = keyName(property);
      if (!key || lastIndex.get(key) === index) return;
      const next = node.properties[index + 1];
      if (!next) throw new Error(`Cannot safely remove trailing duplicate ${key}`);
      removals.push({ start: property.start, end: next.start, key });
    });
  }
  for (const value of Object.values(node)) {
    if (Array.isArray(value)) value.forEach(visit);
    else if (value && typeof value === 'object' && value.type) visit(value);
  }
};

visit(ast);
let output = source;
for (const removal of removals.sort((a, b) => b.start - a.start)) {
  output = output.slice(0, removal.start) + output.slice(removal.end);
}
fs.writeFileSync(file, output);
const counts = removals.reduce((result, item) => {
  result[item.key] = (result[item.key] || 0) + 1;
  return result;
}, {});
console.log(`Removed ${removals.length} duplicate properties:`, counts);
