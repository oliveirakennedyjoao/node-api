const mongoose = require('mongoose');

mongoose.set('useNewUrlParser', true);
mongoose.set('useCreateIndex', true);

mongoose.connect(
    'mongodb+srv://admin:mDwIMeu9HJ8bLtLq@node-server.yiye9.mongodb.net/<dbname>?retryWrites=true&w=majority',    
    () => console.log("Conectado com sucesso!")
);

mongoose.Promise = global.Promise;

module.exports = mongoose;