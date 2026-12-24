export const sizes = [34, 35, 36, 37, 38, 39, 40, 41, 42];
export const categories = [
  { id: 'urbano', name: 'Urbano', text: 'Linhas limpas. Mil possibilidades.', color: '#ddccb9' },
  { id: 'movimento', name: 'Movimento', text: 'Silhuetas inspiradas na corrida.', color: '#c6d4b6' },
  { id: 'essenciais', name: 'Essenciais', text: 'Tons neutros para o cotidiano.', color: '#e2d9cd' },
];
const entries = [
  ['nude-runner', 'Solea Nude Runner', 34990, 'movimento', 'Nude', '#d8bbae', '#b48474'],
  ['salvia-soft', 'Verde Sálvia Soft', 32990, 'urbano', 'Sálvia', '#aabfa8', '#72907a'],
  ['areia-classico', 'Areia Clássico', 29990, 'essenciais', 'Areia', '#d8c4a6', '#a98d6d'],
  ['rose-urbano', 'Rosé Urbano', 31990, 'urbano', 'Rosé', '#dcb3bd', '#aa7c89'],
  ['ivory-fit', 'Ivory Fit', 28990, 'movimento', 'Marfim', '#e6e1d7', '#b5ada0'],
  ['neve-clean', 'Neve Clean', 26990, 'essenciais', 'Branco', '#eeeeea', '#b4b6ad'],
  ['terracota-low', 'Terracota Low', 33990, 'urbano', 'Terracota', '#c78b6b', '#975f49'],
  ['caqui-pure', 'Cáqui Pure', 30990, 'essenciais', 'Cáqui', '#b7ad90', '#8b8162'],
  ['pessego-urbano', 'Pêssego Urbano', 29990, 'urbano', 'Pêssego', '#f0bfab', '#c78971'],
  ['creme-soft-walk', 'Creme Soft Walk', 27990, 'essenciais', 'Creme', '#e7d6b9', '#b7a37f'],
  ['salvia-trail', 'Sálvia Trail', 35990, 'movimento', 'Sálvia', '#a0aa86', '#636d50'],
  ['champagne-slip', 'Champagne Slip', 25990, 'essenciais', 'Champagne', '#dfcdb6', '#b3a08a'],
  ['nude-essential', 'Nude Essential', 27990, 'essenciais', 'Nude', '#dec6ba', '#b19483'],
  ['toffee-minimal', 'Toffee Minimal', 31990, 'urbano', 'Toffee', '#ad886c', '#715440'],
  ['lavanda-calm', 'Lavanda Calm', 28990, 'movimento', 'Lavanda', '#c2b8d9', '#8b7ea5'],
];
export const products = entries.map(([id, name, price, category, color, upper, trim], i) => ({
  id, name, price, category, color, upper, trim, index: i + 1,
  description: {
    urbano: 'Uma silhueta de inspiração urbana, com recortes tonais e presença discreta.',
    movimento: 'Uma interpretação visual do universo esportivo, com formas fluidas e contraste suave.',
    essenciais: 'Uma proposta de design atemporal, feita de linhas simples e cores versáteis.',
  }[category],
}));
export const productById = id => products.find(p => p.id === id);
export const currency = cents => new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(cents / 100);
const normalize = value => String(value || '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().trim();
export function filterProducts({ category = '', search = '', color = '', sort = 'curadoria' } = {}) {
  const term = normalize(search);
  const result = products.filter(p => (!category || p.category === category) &&
    (!color || p.color === color) && (!term || normalize(p.name + ' ' + p.color + ' ' + p.category).includes(term)));
  if (sort === 'preco-asc') result.sort((a,b) => a.price - b.price);
  if (sort === 'preco-desc') result.sort((a,b) => b.price - a.price);
  return result;
}
export function sanitizeCart(value) {
  if (!Array.isArray(value)) return [];
  const merged = new Map();
  for (const row of value) {
    if (!row || !productById(row.id) || !sizes.includes(row.size) || !Number.isInteger(row.qty) || row.qty < 1) continue;
    const key = row.id + ':' + row.size;
    merged.set(key, { id: row.id, size: row.size, qty: Math.min(9, (merged.get(key)?.qty || 0) + row.qty) });
  }
  return [...merged.values()];
}
export function addToCart(cart, id, size) {
  return sanitizeCart([...cart, { id, size, qty: 1 }]);
}
export function changeQuantity(cart, id, size, delta) {
  return sanitizeCart(cart.map(row => row.id === id && row.size === size ? { ...row, qty: row.qty + delta } : row));
}
export const cartTotal = cart => sanitizeCart(cart).reduce((sum, row) => sum + productById(row.id).price * row.qty, 0);
export const cartCount = cart => sanitizeCart(cart).reduce((sum, row) => sum + row.qty, 0);
