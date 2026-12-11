/* Panier partagé par index.html et panier.html (stocké dans le navigateur). Clé = "produit|taille" */
var CART_KEY = 'atome_cart';
var NAME_PREFIX = 'atome_cart:';
/* Le panier est gardé dans localStorage ET dans window.name : certains navigateurs (Firefox, Safari)
   ne partagent pas localStorage entre deux pages ouvertes depuis un fichier local. On lit le plus récent. */
function readStore(){
  var a = null, b = null;
  try { a = JSON.parse(localStorage.getItem(CART_KEY)); } catch(e){}
  try { if (window.name.indexOf(NAME_PREFIX) === 0) b = JSON.parse(window.name.slice(NAME_PREFIX.length)); } catch(e){}
  if (a && a.c && (!b || a.t >= b.t)) return a;
  return b;
}
function getCart(){ var s = readStore(); return (s && s.c) || {}; }
function saveCart(c){
  var s = JSON.stringify({ t: Date.now(), c: c });
  try { localStorage.setItem(CART_KEY, s); } catch(e){}
  try { window.name = NAME_PREFIX + s; } catch(e){}
}
function parseKey(k){ var p = k.split('|'); return { id: p[0], size: p[1] }; }
function stockOf(k){ var p = parseKey(k); return (PRODUCTS[p.id] && PRODUCTS[p.id].stock[p.size]) || 0; }
function cleanCart(){
  var c = getCart(), out = {};
  for (var k in c){ var q = Math.min(parseInt(c[k], 10) || 0, stockOf(k)); if (q > 0) out[k] = q; }
  saveCart(out); return out;
}
function cartCount(){ var c = cleanCart(), n = 0; for (var k in c) n += c[k]; return n; }
function addToCart(k){
  var c = cleanCart(), q = c[k] || 0;
  if (q >= stockOf(k)) return false;
  c[k] = q + 1; saveCart(c); return true;
}
function setQty(k, q){
  var c = cleanCart();
  if (q <= 0) delete c[k]; else if (stockOf(k)) c[k] = Math.min(q, stockOf(k));
  saveCart(c);
}
function updateBadge(){ var el = document.getElementById('cart'), n = cartCount(); if (el){ el.textContent = n; el.hidden = !n; } var link = document.querySelector('.cartlink'); if (link) link.setAttribute('aria-label', n ? 'Voir le panier (' + n + (n === 1 ? ' article)' : ' articles)') : 'Voir le panier'); }
