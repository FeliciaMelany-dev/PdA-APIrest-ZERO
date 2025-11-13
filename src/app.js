import express from 'express';
import produto from './routes/produtoRouter.js';

const app = express();

app.use(express.json());
app.use('/produto', produto)
app.get("/", (req, res) =>{
    res.status(200).send("Bem-vindo à API do Catálogo!")
})

export default app;