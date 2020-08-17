const express = require('express');
const Usuario = require('../model/usuario');
const router = express.Router();

router.post('/', async (request, response) => {
    try{                
        const usuario = await Usuario.create(request.body);
        return response.send(usuario);
    } catch (erro) {        
        return response.sendError('Erro ao cadastrar usuário!', 400);
    }
});

router.get('/', async (request, response) => {        
    const usuarioLista = await Usuario.find({});
    response.status(200).send(usuarioLista);    
});

router.get('/:id', async (request, response) => {
    try{
        const usuario = await Usuario.findById(request.params.id);
        response.status(200).send(usuario);
    }catch (erro){
        return response.sendError('Usuário não encontrado!', 400);
    }         
});

router.put('/:id', async (request, response) => {            
    try{        
        const usuario = await Usuario.findByIdAndUpdate(request.params.id, request.body);
        return response.send(usuario);
    } catch (erro) {
        return response.status(400).send({ error: 'Erro ao atualizar usuário!' });
    }
});

router.delete('/:id', async (request, response) => {    
    const usuarioLista = await Usuario.findByIdAndDelete(request.params.id);
    response.status(200).send(usuarioLista);    
});

module.exports = app => app.use('/usuario', router);