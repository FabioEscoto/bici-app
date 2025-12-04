const Bicicleta = require('../models/Bicicleta');

exports.list = (req, res) => res.json(Bicicleta.all());

exports.create = (req, res) => {
  const { color, modelo, lat, lng } = req.body;
  const nueva = {
    id: Bicicleta.all().length + 1,
    color, modelo,
    lat: parseFloat(lat),
    lng: parseFloat(lng)
  };
  res.status(201).json(Bicicleta.add(nueva));
};

exports.delete = (req, res) => {
  Bicicleta.removeById(req.params.id);
  res.status(204).send();
};