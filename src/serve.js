import app from "./app.js";
import dotenv from "dotenv";

dotenv.config();

const PORT = process.env.PORT || 3000;

app.listen(PORT, () =>{
    console.log(`Servidor rodando! ${PORT}`)
});
//mantem o node ativo, não finaliza o processo
process.stdin.resume()
//captura o contro+C ou qualquer sinal de encerramento do terminarl
process.on("SIGINT", () =>{
    console.log("\n Encerrando servidor");
    server.close(() =>{
        console.log('Servidor encerrando com sucesso!');
        process.exit(0); //Servidor encerrando 
    })
})