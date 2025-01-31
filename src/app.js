/*  O express é responsável por fazer o servidor entender as rotas. Também está associada ao MVC
 *   O bodyParser é responsavel por fazer o servidor entender as requisições;
 */

const express = require("express");
const rotas = require("../routes");
const sendError = require("@helper/sendError");
const bodyParser = require("body-parser");
const mongoose = require("./services/conexaoBD");
const cors = require("cors");

const corsOptions = {
  origin: "*",
  optionsSuccessStatus: 200,
};

const app = express();

app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: false }));

app.use(sendError);

app.use("/", rotas);

app.use(cors(corsOptions));

require("./controller/usuarioController")(app);

mongoose.set("useNewUrlParser", true);
mongoose.set("useCreateIndex", true);

module.exports = app;
