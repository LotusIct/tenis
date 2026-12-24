import React, { useEffect, useId, useState } from 'react';
import { products, categories, sizes, productById, currency, filterProducts, sanitizeCart, addToCart, changeQuantity, cartCount, cartTotal } from './soleaCatalog';
import './App.css';

const STORAGE = 'solea-demo-bag-v1';
function readCart() {
  try { return sanitizeCart(JSON.parse(localStorage.getItem(STORAGE) || '[]')); } catch { return []; }
}
function getRoute() {
  const raw = window.location.hash.replace(/^#/, '') || '/';
  const [path, query = ''] = raw.split('?');
  return { parts: path.split('/').filter(Boolean), query: new URLSearchParams(query), raw };
}
const categoryName = id => categories.find(c => c.id === id)?.name || 'Coleção';
const Arrow = () => <span aria-hidden="true">↗</span>;
function LinkButton({ to, children, secondary = false }) {
  return <a className={'button ' + (secondary ? 'button-outline' : '')} href={to}>{children}<Arrow /></a>;
}
function Shoe({ product, className = '' }) {
  const id = useId().replace(/:/g, '');
  const sporty = product.category === 'movimento';
  return <svg className={'shoe ' + className} viewBox="0 0 640 390" role="img" aria-label={'Ilustração conceitual do modelo ' + product.name} xmlns="http://www.w3.org/2000/svg">
    <defs>
      <linearGradient id={id + 'u'} x1="0" y1="0" x2=".8" y2="1"><stop stopColor={product.upper}/><stop offset="1" stopColor={product.trim}/></linearGradient>
      <linearGradient id={id + 's'} x1="0" y1="0" x2="0" y2="1"><stop stopColor="#faf7ed"/><stop offset="1" stopColor="#bcb6a8"/></linearGradient>
      <filter id={id+'b'} x="-30%" y="-100%" width="160%" height="300%"><feGaussianBlur stdDeviation="15"/></filter>
      <pattern id={id+'p'} width="10" height="10" patternUnits="userSpaceOnUse"><path d="M0 4h10M4 0v10" stroke="#fff" strokeOpacity=".12" strokeWidth="1"/></pattern>
    </defs>
    <ellipse cx="335" cy="327" rx="252" ry="22" fill="#423b33" opacity=".18" filter={'url(#'+id+'b)'}/>
    <g transform="rotate(-8 320 220)">
      <path d="M55 256q9-37 32-61c18-24 23-57 20-88q10-22 48-17l35 9q23 5 39 36l20-28q13-12 34-1l65 39q42 31 83 49l103 23q41 10 59 38l-14 25-470 6q-54-1-54-30Z" fill={'url(#'+id+'u)'} stroke={product.trim} strokeWidth="3"/>
      <path d="M112 107q23-17 49-8l57 37-12 37-61-21-40 9Z" fill="#52473d" opacity=".68"/>
      <path d="M113 154q40-11 83 15l39 43-92 37-65-7q3-46 35-88Z" fill={product.upper} stroke={product.trim} strokeWidth="3"/>
      <path d="M207 172l40-40 83 36 58 48-89 24-66-28Z" fill={product.upper} stroke={product.trim} strokeWidth="2"/>
      <path d="M350 181q36 24 84 31l92 17q37 6 49 27l-38 21-173-17-73-20Z" fill={'url(#'+id+'p)'} stroke={product.trim} strokeWidth="2"/>
      <path d={sporty ? 'M154 209q70 21 136 2l104-25-41 42-115 24-98-18Z' : 'M158 199l103 34 93-24-48 29-66 17-92-35Z'} fill="#f6f0e6" opacity=".9" stroke={product.trim} strokeWidth="1.5"/>
      {[0,1,2,3,4].map(i => <g key={i}><circle cx={241+i*19} cy={152+i*9} r="4" fill="#51453c"/><circle cx={217+i*19} cy={177+i*9} r="4" fill="#51453c"/><path d={'M'+(241+i*19)+' '+(152+i*9)+'l-24 25'} stroke="#faf4e8" strokeWidth="7" strokeLinecap="round"/></g>)}
      <path d="M56 254q63 12 110 0l99-3q59 10 115 7l187-7q21 0 29 17l-4 24q-20 20-110 22l-362 4q-56-3-69-27Z" fill={'url(#'+id+'s)'} stroke="#aaa495" strokeWidth="2"/>
      <path d="M54 287q31 17 89 16l354-6q56-1 94-13l-3 11q-35 24-109 25l-354 5q-63-5-72-22Z" fill="#797568"/>
      {Array.from({length:17},(_,i)=><path key={i} d={'M'+(88+i*28)+' 307v9'} stroke="#e6e0d4" strokeWidth="2.5"/>)}
      <path d="M77 265q58 10 92-1l94-3 124 10 178-10" fill="none" stroke="#fffaf0" strokeWidth="3" opacity=".85"/>
      <path d="M145 172l-24 55M349 197l52 23 94 17" fill="none" stroke={product.trim} strokeWidth="2" strokeDasharray="4 6"/>
      <text x="144" y="195" fill="#584e43" fontSize="12" fontFamily="sans-serif" fontWeight="700" letterSpacing="2">SOLEA</text>
    </g>
  </svg>;
}
function ProductCard({ p }) {
  return <article className="product-card">
    <a className="product-image" href={'#/produto/'+p.id} style={{ '--tone': p.upper }}>
      <span className="index">S / {String(p.index).padStart(2,'0')}</span><Shoe product={p}/><span className="image-arrow" aria-hidden="true">↗</span>
    </a>
    <div className="product-meta"><div><a href={'#/produto/'+p.id} className="product-title">{p.name}</a><p>{categoryName(p.category)} · {p.color}</p></div><strong>{currency(p.price)}</strong></div>
  </article>;
}
function Home() {
  const chosen = products[0];
  return <>
    <section className="hero container">
      <div className="hero-copy"><span className="eyebrow"><i/> COLEÇÃO CONCEITO / 01</span><h1>Seu passo.<br/>Seu <em>ritmo.</em></h1><p>Uma coleção de tênis que traduz tons naturais, linhas urbanas e novas formas de movimento. Explore a experiência Solea.</p><LinkButton to="#/colecao">Explorar coleção</LinkButton><div className="hero-note"><span>01—15</span><span>15 modelos conceituais<br/>Três linhas de design</span></div></div>
      <div className="hero-art"><span className="hero-number">01 / 15</span><span className="hero-word" aria-hidden="true">MOVE.</span><div className="hero-ring"/><Shoe product={chosen}/><div className="hero-caption"><span>SOLEA · CONCEITO VISUAL</span><strong>{chosen.name}</strong><small>{chosen.color} / {categoryName(chosen.category)}</small></div><a href={'#/produto/'+chosen.id} className="hero-plus" aria-label={'Ver '+chosen.name}>↗</a></div>
    </section>
    <div className="design-strip"><span>ESTILO É MOVIMENTO</span><span>+</span><span>PALETA NATURAL</span><span>+</span><span>15 DESIGNS</span><span>+</span><span>DESIGN CONCEITUAL</span></div>
    <section className="container section"><div className="section-heading"><div><span className="eyebrow">01 / LINHAS</span><h2>Encontre seu estilo.</h2></div><p>Três leituras de uma mesma ideia:<br/>a liberdade de escolher.</p></div><div className="category-grid">{categories.map(c=><a className="category-card" key={c.id} href={'#/colecao/'+c.id} style={{'--category':c.color}}><span className="eyebrow">SOLEA / {String(categories.indexOf(c)+1).padStart(2,'0')}</span><Shoe product={products.find(p=>p.category===c.id)}/><div><h3>{c.name}</h3><p>{c.text}</p><Arrow/></div></a>)}</div></section>
    <section className="container section"><div className="section-heading"><div><span className="eyebrow">02 / CURADORIA</span><h2>Em foco.</h2></div><LinkButton to="#/colecao" secondary>Ver todos os modelos</LinkButton></div><div className="product-grid">{[0,1,6,14].map(i=><ProductCard key={products[i].id} p={products[i]}/>)}</div></section>
    <section className="container editorial"><span className="eyebrow">03 / O MANIFESTO</span><h2>Não é sobre seguir.<br/><em>É sobre ir.</em></h2><div><p>Uma experiência de e-commerce independente, explorando a relação entre cor, forma e a rotina de quem se move.</p><LinkButton to="#/sobre" secondary>Conheça a Solea</LinkButton></div></section>
  </>;
}
function Collection({ category, initialSearch }) {
  const [search,setSearch]=useState(initialSearch || '');
  const [color,setColor]=useState('');
  const [sort,setSort]=useState('curadoria');
  const filtered=filterProducts({category,search,color,sort});
  return <section className="container page">
    <p className="crumb"><a href="#/">Início</a> / {categoryName(category)}</p><div className="page-heading"><span className="eyebrow">01 / CATÁLOGO</span><h1>{category ? categoryName(category) : 'A coleção.'}</h1><p>Explore o catálogo demonstrativo por estilo, cor ou faixa de preço.</p></div>
    <nav className="category-tabs" aria-label="Categorias">{[{id:'',name:'Todos'},...categories].map(c=><a key={c.id} aria-current={c.id===category?'page':undefined} href={'#/colecao'+(c.id?'/'+c.id:'')}>{c.name}</a>)}</nav>
    <div className="filters"><label>Buscar modelo<input type="search" value={search} onChange={e=>setSearch(e.target.value)} placeholder="Ex.: sálvia"/></label><label>Cor<select value={color} onChange={e=>setColor(e.target.value)}><option value="">Todas as cores</option>{[...new Set(products.map(p=>p.color))].map(c=><option key={c}>{c}</option>)}</select></label><label>Ordenar<select value={sort} onChange={e=>setSort(e.target.value)}><option value="curadoria">Curadoria</option><option value="preco-asc">Menor preço</option><option value="preco-desc">Maior preço</option></select></label></div>
    <p className="results" role="status">{filtered.length} {filtered.length===1?'modelo encontrado':'modelos encontrados'}</p>
    {filtered.length ? <div className="product-grid">{filtered.map(p=><ProductCard key={p.id} p={p}/>)}</div> : <div className="empty"><h2>Nenhum modelo encontrado.</h2><p>Experimente outra cor ou palavra.</p><button className="button" onClick={()=>{setSearch('');setColor('');setSort('curadoria')}}>Limpar filtros</button></div>}
  </section>;
}
function Product({ p, add }) {
  const [size,setSize]=useState(null); const [message,setMessage]=useState('');
  return <section className="container page"><p className="crumb"><a href="#/">Início</a> / <a href="#/colecao">Coleção</a> / {p.name}</p><div className="detail-grid">
    <div className="detail-image" style={{'--tone':p.upper}}><span className="eyebrow">S / {String(p.index).padStart(2,'0')}</span><Shoe product={p}/><small>ILUSTRAÇÃO CONCEITUAL / NÃO É UMA FOTO DE PRODUTO REAL</small></div>
    <div className="detail-copy"><span className="eyebrow">{categoryName(p.category)} / {p.color}</span><h1>{p.name}</h1><strong className="detail-price">{currency(p.price)}</strong><p>{p.description}</p><p className="small">Valor ilustrativo. Nenhum estoque, venda ou entrega real.</p><div className="color-line"><span className="swatch" style={{background:p.upper}}/> Cor: <strong>{p.color}</strong></div><fieldset><legend>Escolha o tamanho (BR)</legend><div className="size-grid">{sizes.map(n=><button type="button" key={n} aria-pressed={size===n} onClick={()=>{setSize(n);setMessage('')}}>{n}</button>)}</div></fieldset>
    <a href="#/guia" className="text-link">Ver guia de tamanhos ↗</a><button disabled={!size} className="button full" onClick={()=>{add(p.id,size);setMessage('Modelo adicionado à sua sacola de demonstração.')}}>Adicionar à sacola <Arrow/></button><p className="notice" role="status">{message}</p>{message&&<LinkButton to="#/sacola" secondary>Ir para a sacola</LinkButton>}
    <details open><summary>Sobre o design</summary><p>Modelo demonstrativo que explora a combinação de silhueta, contraste e cor no design de calçados. Não representa especificação técnica nem material real.</p></details><details><summary>Compra e entrega</summary><p>O carrinho e a conclusão são simulações locais. Não há cobrança, entrega, cadastro ou envio de informações.</p></details></div></div>
    <div className="section"><span className="eyebrow">MAIS DA LINHA</span><h2>Continue explorando.</h2><div className="product-grid">{products.filter(q=>q.category===p.category&&q.id!==p.id).slice(0,4).map(q=><ProductCard key={q.id} p={q}/>)}</div></div>
  </section>;
}
function Cart({ cart, update, remove }) {
  const count=cartCount(cart);
  return <section className="container page"><p className="crumb"><a href="#/">Início</a> / Sacola</p><div className="page-heading"><span className="eyebrow">02 / SELEÇÃO</span><h1>Sua sacola.</h1><p>{count} {count===1?'item':'itens'} na simulação.</p></div>
    {!count?<div className="empty"><h2>Novos passos começam aqui.</h2><p>Explore a coleção para adicionar seu primeiro modelo.</p><LinkButton to="#/colecao">Ver coleção</LinkButton></div>:<div className="cart-layout"><div className="cart-items">{cart.map(row=>{const p=productById(row.id);return <article className="cart-row" key={row.id+':'+row.size}><a href={'#/produto/'+p.id} className="cart-image" style={{'--tone':p.upper}}><Shoe product={p}/></a><div><a className="product-title" href={'#/produto/'+p.id}>{p.name}</a><p>Tamanho {row.size} · {p.color}</p><div className="quantity"><button disabled={row.qty<=1} onClick={()=>update(row,-1)} aria-label={'Diminuir quantidade de '+p.name}>−</button><span aria-live="polite">{row.qty}</span><button disabled={row.qty>=9} onClick={()=>update(row,1)} aria-label={'Aumentar quantidade de '+p.name}>+</button></div><button className="text-link remove" onClick={()=>remove(row)}>Remover</button></div><strong>{currency(p.price*row.qty)}</strong></article>})}</div><aside className="summary"><span className="eyebrow">RESUMO DA SACOLA</span><h2>Revise sua seleção.</h2><div className="summary-line"><span>Subtotal simulado</span><strong>{currency(cartTotal(cart))}</strong></div><div className="summary-line"><span>Entrega</span><span>Não aplicável</span></div><div className="summary-line total"><span>Total de exemplo</span><strong>{currency(cartTotal(cart))}</strong></div><LinkButton to="#/finalizar">Finalizar simulação</LinkButton><p className="small">Nenhuma cobrança será realizada.</p></aside></div>}
  </section>;
}
function Checkout({cart,clear}) {
  const [confirmed,setConfirmed]=useState(false);const [ack,setAck]=useState(false);const [receipt,setReceipt]=useState(null);
  return <section className="container page"><p className="crumb"><a href="#/">Início</a> / <a href="#/sacola">Sacola</a> / Finalizar</p><div className="page-heading"><span className="eyebrow">03 / DEMONSTRAÇÃO</span><h1>{confirmed?'Simulação concluída.':'Último passo.'}</h1></div>
    {confirmed?<div className="empty success" role="status"><span className="success-mark">✓</span><h2>Seleção de exemplo concluída!</h2><p>{receipt.count} item(ns) · {currency(receipt.total)} · Nenhum pedido, pagamento ou envio real foi criado.</p><LinkButton to="#/colecao">Voltar à coleção</LinkButton></div>:cart.length?<div className="cart-layout"><div className="info-panel"><h2>Como funciona?</h2><p>Esta etapa demonstra a jornada de um e-commerce. Sua seleção fica neste navegador; não solicitamos nome, endereço, contato ou dados de pagamento.</p><label className="ack"><input type="checkbox" checked={ack} onChange={e=>setAck(e.target.checked)}/> Entendo que este é um ambiente de demonstração, sem compra real.</label><button className="button" disabled={!ack} onClick={()=>{setReceipt({count:cartCount(cart),total:cartTotal(cart)});clear();setConfirmed(true)}}>Concluir demonstração <Arrow/></button></div><aside className="summary"><h2>Seu resumo</h2>{cart.map(row=><div className="summary-line" key={row.id+':'+row.size}><span>{productById(row.id).name} ×{row.qty}<br/><small>BR {row.size}</small></span><strong>{currency(productById(row.id).price*row.qty)}</strong></div>)}<div className="summary-line total"><strong>Total fictício</strong><strong>{currency(cartTotal(cart))}</strong></div></aside></div>:<div className="empty"><h2>Sua sacola está vazia.</h2><LinkButton to="#/colecao">Explorar coleção</LinkButton></div>}
  </section>;
}
function Guide() {
  return <section className="container page"><p className="crumb"><a href="#/">Início</a> / Guia</p><div className="page-heading"><span className="eyebrow">04 / GUIA</span><h1>Encontre a numeração.</h1><p>Uma interface de referência para escolher os tamanhos do catálogo fictício.</p></div><div className="guide-grid"><div className="info-panel"><h2>Numeração de exemplo</h2><p>Os modelos demonstrativos usam a faixa brasileira abaixo; ela não representa uma tabela real de medidas ou recomendação de ajuste.</p><table><caption>Tamanhos disponíveis na simulação</caption><thead><tr><th>Faixa</th><th>Numeração BR</th></tr></thead><tbody><tr><td>Menores</td><td>34 · 35 · 36</td></tr><tr><td>Intermediários</td><td>37 · 38 · 39</td></tr><tr><td>Maiores</td><td>40 · 41 · 42</td></tr></tbody></table><LinkButton to="#/colecao">Voltar à coleção</LinkButton></div><div className="info-panel pale"><h2>Em uma loja real</h2><ol><li>Consulte a tabela do fabricante para aquele modelo.</li><li>Meça os dois pés conforme a orientação da marca.</li><li>Compare a medida com a tabela e confira as condições de troca.</li></ol><p>Este portfólio não fornece medidas de calçados reais.</p></div></div></section>;
}
function About() {
  return <section className="container page"><p className="crumb"><a href="#/">Início</a> / Sobre</p><div className="page-heading"><span className="eyebrow">05 / CONCEITO</span><h1>Design em movimento.</h1><p>Solea é um projeto conceitual de e-commerce de Michaela Galbiati.</p></div><div className="about-feature"><div><h2>Uma coleção, muitas possibilidades.</h2><p>O projeto original explora uma coleção de tênis em cores naturais. Nesta versão, o catálogo se transforma em uma experiência navegável, da descoberta à seleção e ao checkout simulado.</p><p>As ilustrações vetoriais são uma leitura gráfica dos modelos, sem representar fotos de calçados ou alegações de desempenho.</p><LinkButton to="#/colecao">Descubra os 15 modelos</LinkButton></div><div style={{'--tone':products[10].upper}} className="detail-image"><Shoe product={products[10]}/></div></div><div className="guide-grid"><div className="info-panel"><h2>Projeto técnico</h2><p>React, navegação por hash, estado local, catálogo filtrável e fluxo de seleção acessível. Sem integração externa ou coleta de dados.</p></div><div className="info-panel pale"><h2>Sobre esta demonstração</h2><p>Preços, disponibilidade de tamanhos e finalização são apenas ilustrativos. Não existe loja, transação ou garantia comercial associada.</p></div></div></section>;
}
function NotFound() { return <section className="container page empty"><h1>Página não encontrada.</h1><p>Continue a explorar a coleção Solea.</p><LinkButton to="#/">Voltar ao início</LinkButton></section>; }
export default function App() {
  const [route,setRoute]=useState(getRoute);const [cart,setCart]=useState(readCart);
  useEffect(()=>{const changed=()=>{setRoute(getRoute());window.scrollTo(0,0)};window.addEventListener('hashchange',changed);return()=>window.removeEventListener('hashchange',changed)},[]);
  useEffect(()=>{try{localStorage.setItem(STORAGE,JSON.stringify(cart))}catch{}},[cart]);
  const [section,sub]=route.parts;const p=section==='produto'?productById(sub):null;
  useEffect(()=>{document.title=(p?.name || ({colecao:'Coleção',sacola:'Sacola',finalizar:'Finalizar',guia:'Guia',sobre:'Sobre'}[section] || 'Seu passo. Seu ritmo.'))+' | Solea';},[p,section]);
  let page=<NotFound/>;
  if (!section) page=<Home/>;
  else if(section==='colecao'&&(!sub||categories.some(c=>c.id===sub))&&route.parts.length<3) page=<Collection key={route.raw} category={sub||''} initialSearch={route.query.get('q')}/>;
  else if(p&&route.parts.length===2) page=<Product key={p.id} p={p} add={(id,size)=>setCart(c=>addToCart(c,id,size))}/>;
  else if(route.parts.length===1&&section==='sacola') page=<Cart cart={cart} update={(row,delta)=>setCart(c=>changeQuantity(c,row.id,row.size,delta))} remove={row=>setCart(c=>c.filter(r=>r.id!==row.id||r.size!==row.size))}/>;
  else if(route.parts.length===1&&section==='finalizar') page=<Checkout cart={cart} clear={()=>setCart([])}/>;
  else if(route.parts.length===1&&section==='guia') page=<Guide/>;
  else if(route.parts.length===1&&section==='sobre') page=<About/>;
  return <><a href="#main" className="skip" onClick={e=>{e.preventDefault();document.getElementById('main').focus()}}>Ir ao conteúdo</a><div className="top-note">SOLEA / PROJETO CONCEITUAL DE E-COMMERCE <span>SEM VENDAS REAIS</span></div><header className="header"><div className="container nav"><a className="logo" href="#/" aria-label="Solea — início">solea<span>.</span></a><nav aria-label="Menu principal"><a aria-current={section==='colecao'||section==='produto'?'page':undefined} href="#/colecao">Coleção</a><a aria-current={section==='guia'?'page':undefined} href="#/guia">Guia</a><a aria-current={section==='sobre'?'page':undefined} href="#/sobre">Sobre</a></nav><a className="bag" href="#/sacola" aria-label={'Sacola, '+cartCount(cart)+' itens'}><svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M5 7h14l2 14H3L5 7Zm4 0V5a3 3 0 0 1 6 0v2" stroke="currentColor" strokeWidth="1.7" strokeLinejoin="round"/></svg><span>Sacola ({cartCount(cart)})</span></a></div></header><main id="main" tabIndex="-1">{page}</main><footer><div className="container footer-grid"><div><a className="logo" href="#/">solea<span>.</span></a><p>Seu passo. Seu ritmo.<br/>Projeto conceitual por Michaela Galbiati.</p></div><nav aria-label="Explore"><h3>Explore</h3><a href="#/colecao">Coleção</a><a href="#/colecao/urbano">Urbano</a><a href="#/colecao/movimento">Movimento</a><a href="#/colecao/essenciais">Essenciais</a></nav><nav aria-label="Informações"><h3>Informações</h3><a href="#/sobre">Sobre o projeto</a><a href="#/guia">Guia de tamanhos</a><a href="#/sacola">Sacola</a></nav><p className="footer-note">Uma demonstração independente. Todos os produtos e preços são ilustrativos; não há venda, cobrança ou entrega.</p></div><div className="container footer-bottom"><span>SOLEA / PROJETO CONCEITUAL</span><span>React · Portfólio</span></div></footer></>;
}
