import { render, screen, fireEvent } from '@testing-library/react';
import App from './App';
import { products, filterProducts, addToCart, changeQuantity, sanitizeCart, cartCount, cartTotal } from './soleaCatalog';
beforeEach(()=>{window.location.hash='/';localStorage.clear();window.scrollTo=jest.fn()});
test('preserves 15 models and filters accents, category, color and prices',()=>{
  expect(products).toHaveLength(15);
  expect(filterProducts({search:'salvia'})).toHaveLength(2);
  expect(filterProducts({category:'movimento',color:'Sálvia'}).map(p=>p.id)).toEqual(['salvia-trail']);
  const sorted=filterProducts({sort:'preco-asc'});
  expect(sorted[0].price).toBe(25990);
  expect(sorted.at(-1).price).toBe(35990);
});
test('cart validates size and merges variants, quantities and totals',()=>{
  let cart=addToCart([],products[0].id,37);
  cart=addToCart(cart,products[0].id,37);
  cart=addToCart(cart,products[0].id,38);
  expect(cartCount(cart)).toBe(3);
  expect(cartTotal(cart)).toBe(34990*3);
  expect(sanitizeCart([{id:'unknown',size:37,qty:1},{id:products[0].id,size:70,qty:1}])).toEqual([]);
  cart=changeQuantity(cart,products[0].id,37,-1);
  expect(cartCount(cart)).toBe(2);
  for(let i=0;i<20;i++) cart=addToCart(cart,products[0].id,38);
  expect(cart.find(row=>row.size===38).qty).toBe(9);
});
test('renders homepage and conceptual note',()=>{
  render(<App />);
  expect(screen.getByRole('heading',{level:1,name:/Seu passo. Seu ritmo./i})).toBeInTheDocument();
  expect(screen.getByRole('link',{name:'Explorar coleção'})).toBeInTheDocument();
});
test('product selection requires size, adds and stores bag',()=>{
  window.location.hash='/produto/nude-runner';
  render(<App/>);
  const add=screen.getByRole('button',{name:/Adicionar à sacola/i});
  expect(add).toBeDisabled();
  fireEvent.click(screen.getByRole('button',{name:'37'}));
  expect(add).toBeEnabled();
  fireEvent.click(add);
  expect(screen.getByRole('status')).toHaveTextContent('Modelo adicionado');
  expect(JSON.parse(localStorage.getItem('solea-demo-bag-v1'))).toEqual([{id:'nude-runner',size:37,qty:1}]);
});
