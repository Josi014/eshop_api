const { getCategoriasDB, addCategoriaDB, deleteCategoriaDB, getCategoriasPorCodigoDB, updateCategoriaDB } = require('../usecases/categoriaUseCases')

const getCategorias = async (request, response) => {
    await getCategoriasDB()
        .then(data => response.status(200).json(data))
        .catch(err => response.status(400).json({
            status: 'error',
            message: 'Erro ao consultar categorias: ' + err
        }));
}

const addCategoria = async (resquest, response) => {
    await addCategoriaDB(resquest.body)
    .then(data => response.status(200).json({
        status: "success",
        message: "Categoria criada",
        objeto: data
    }))
    .catch(err => response.status(400).json({
        status: 'error',
        message: err
    }));
}

const updateCategoria = async (resquest, response) => {
    await updateCategoriaDB(resquest.body)
    .then(data => response.status(200).json({
        status: "success",
        message: "Categoria atualizada",
        objeto: data
    }))
    .catch(err => response.status(400).json({
        status: 'error',
        message: err
    }));
}

const deleteCategoria = async (resquest, response) => {
    await deleteCategoriaDB(parseInt(resquest.params.codigo))
    .then(data => response.status(200).json({
        status: "success",
        message: data
    }))
    .catch(err => response.status(400).json({
        status: 'error',
        message: err
    }));
}

const getCategoriasPorCodigo = async (resquest, response) => {
    await getCategoriasPorCodigoDB(parseInt(resquest.params.codigo))
    .then(data => response.status(200).json(data))
    .catch(err => response.status(400).json({
        status: 'error',
        message: err
    }));
}

module.exports = {
    getCategorias,
    addCategoria,
    updateCategoria,
    deleteCategoria,
    getCategoriasPorCodigo
}