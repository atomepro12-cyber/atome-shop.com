/* Catalogue : modifie ici les prix, le stock par taille et les photos.
   photo  = image principale (dépose le fichier dans le dossier images/)
   photo2 = image au survol (facultatif : ignorée si le fichier n'existe pas)
   Sans photo, la boutique affiche le visuel CSS avec le logo. */
var SIZES = ['S', 'M', 'L', 'XL'];
var PRODUCTS = {
  'tshirt-noir':  { name: 'T-shirt noir ATØME',  desc: 'Imprimé dos · coton épais', price: 39, kind: 'tee',  tone: 'black', img: 'images/dos.jpg',  photo: 'images/tshirt-noir.jpg',  photo2: 'images/tshirt-noir-2.jpg',  stock: { S: 5, M: 8, L: 6, XL: 3 } },
  'tshirt-blanc': { name: 'T-shirt blanc ATØME', desc: 'Imprimé dos · coton épais', price: 39, kind: 'tee',  tone: 'white', img: 'images/dos.jpg',  photo: 'images/tshirt-blanc.jpg', photo2: 'images/tshirt-blanc-2.jpg', stock: { S: 5, M: 8, L: 6, XL: 3 } },
  'pull-blanc':   { name: 'Pull blanc ATØME',    desc: 'Logo poitrine · molleton',  price: 79, kind: 'pull', tone: 'white', img: 'images/logo.png', photo: 'images/pull-blanc.jpg',   photo2: 'images/pull-blanc-2.jpg',   stock: { S: 3, M: 4, L: 3, XL: 2 } },
  'pull-noir':    { name: 'Pull noir ATØME',     desc: 'Logo poitrine · molleton',  price: 79, kind: 'pull', tone: 'black', img: 'images/logo.png', photo: 'images/pull-noir.jpg',    photo2: 'images/pull-noir-2.jpg',    stock: { S: 3, M: 4, L: 3, XL: 2 } }
};
