const { Router } = require('express');
const { getCategorias, addCategoria, updateCategoria, getCategoriasPorCodigo, deleteCategoria } = require('../controllers/categoriaController');
const rotasCategorias = new Router();

rotasCategorias.route('/categoria')
    .get(getCategorias)
    .post(addCategoria)
    .put(updateCategoria)

rotasCategorias.route('/categoria/:codigo')
    .get(getCategoriasPorCodigo)
    .delete(deleteCategoria)

module.exports = { rotasCategorias };
