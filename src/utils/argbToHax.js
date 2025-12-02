export function rgbaToHex(color) {
  if (color.startsWith('#')) {
    return color;
  } else {
    const [r, g, b] = color.match(/(\d+(\.\d+)?)/g).map(Number);
    return `#${r.toString(16).padStart(2, '0')}${g.toString(16).padStart(2, '0')}${b.toString(16).padStart(2, '0')}`;
  }
}
