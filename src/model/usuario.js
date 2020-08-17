const mongoose = require('mongoose');

const UsuarioSchema = new mongoose.Schema({
    nome: String,    
    login: String,
    senha: String,
    email: String,    
    dataDeNascimento: Date,
    criadoEm: Date,
});

const Usuario = mongoose.model('Usuario', UsuarioSchema);

module.exports = Usuario;