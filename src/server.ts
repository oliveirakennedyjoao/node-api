import express from "express";
import { appointmentsRouter, homeRouter, usersRouter } from "./routes";
import cors from "cors";
import bodyParser from "body-parser";

const app = express();

const PORT = 3000;

const corsOptions = {
  origin: "*",
  optionsSuccessStatus: 200,
};

app.use(cors(corsOptions));
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: false }));

app.use([appointmentsRouter, homeRouter, usersRouter]);

app.listen(PORT, (erro: any) => {
  console.clear();

  if (erro) {
    return console.log("Erro ao iniciar o servidor!");
  } else {
    console.log(`Servidor ouvindo em http://localhost:${PORT}`);
  }
});
