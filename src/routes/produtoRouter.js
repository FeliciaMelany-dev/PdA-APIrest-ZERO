import { Router } from "express";
import ProdutoController from "../controller/ProdutoController.js";

const produto = Router();

produto.get('/', ProdutoController.GetAll);

produto.get('/:id', ProdutoController.GetOne);

produto.post('/',   ProdutoController.Create);

produto.put('/:id', ProdutoController.Update);

produto.delete('/:id',  ProdutoController.deletar);

export default produto;