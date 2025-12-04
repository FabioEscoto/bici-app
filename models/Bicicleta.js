let bicicletas = [
  { id: 1, color: "roja", modelo: "urbana", lat: -33.4489, lng: -70.6693 },
  { id: 2, color: "blanca", modelo: "montaña", lat: -33.4569, lng: -70.6483 }
];

class Bicicleta {
  static all() { return bicicletas; }
  static add(bici) { bicicletas.push(bici); return bici; }
  static findById(id) { return bicicletas.find(b => b.id === parseInt(id)); }
  static removeById(id) { bicicletas = bicicletas.filter(b => b.id !== parseInt(id)); }
}

module.exports = Bicicleta;