const express = require("express");
const app = express();

const appointmentRoutes = require("./routes/appointments");
const homeRoutes = require("./routes/home");

const cors = require("cors");
const bodyParser = require("body-parser");

const PORT = 3000;

const corsOptions = {
  origin: "*",
  optionsSuccessStatus: 200,
};

// app.use(cors(corsOptions));
// app.use(bodyParser.json());
// app.use(bodyParser.urlencoded({ extended: false }));

// app.use(appointmentRoutes);
// app.use(homeRoutes);

app.listen(PORT, (erro: any) => {
  console.clear();

  if (erro) {
    return console.log("Erro ao iniciar o servidor!");
  } else {
    console.log(`Servidor ouvindo em http://localhost:${PORT}`);
  }
});
