require('module-alias/register');

const config = require('./src/config'); 
const app = require('@app');

app.listen(8000, (erro) => {

    console.clear();

    if (erro) {
        return console.log('Erro ao iniciar o servidor!');
    } else {        
        console.log(`Servidor ouvindo em http://localhost:${config.app.port}`);
    }    
});