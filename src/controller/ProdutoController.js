import Produto from "../models/Produto.js";

let produtos = []
let proximoId = 1

class ProdutoController{
    

    static GetAll(req, res,){
        try{
        res.status(200).json(produtos);
        }catch(err){
            res.status(400).send("Não foi possível pegar os produtos")
        }
    }

    static GetOne(req, res) {
    try {
      const id = parseInt(req.params.id);
      const produto = produtos.find((p) => p.id === id);

      if (!produto) {
        return res.status(404).json({ message: "Produto não encontrado." });
      }

      return res.status(200).json(produto);
    } catch (err) {
      console.error("Erro ao buscar produto:", err);
      return res.status(500).json({ erro: "Erro interno do servidor" });
    }
  }

     static Create(req, res) {
    const { nome, categoria, preco } = req.body;
    try {
      if (!nome || !categoria || !preco) {
        return res.status(400).json({
          message: "Campos obrigatórios: nome, categoria, preço",
        });
      }

      const novoProduto = new Produto(proximoId++, nome, categoria, preco);
      produtos.push(novoProduto);

      return res.status(201).json({
        message: "Produto criado com sucesso!",
        produto: novoProduto,
      });
    } catch (err) {
      console.error("Erro ao criar produto:", err);
      return res.status(500).json({ erro: "Erro interno do servidor" });
    }
  }

    static Update(req, res){
        const{id} = parseInt(req.params)
        try{
        const produtoIndex = produto.findIndex(produto => produto.id === id)

        if(produtoIndex === -1){
            res.status(400).json({message: 'Produto não encontrado'})
        }

        const {nome, categoria, preco} = req.body

        if (nome) produtos[produtoIndex].nome = nome;

        if (categoria) produtos[produtoIndex].categoria = categoria;

        if (preco) produtos[produtoIndex].preco = preco;

        res.satus(200).json(this.produtos[produtoIndex])

        }catch(err){
            res.status(500).json({erro: "Erro interno do servidor"})
        }
    }
     
    static deletar(req, res) {
    const id = parseInt(req.params.id);

    const produtoIndex = produtos.findIndex(p => p.id === id);

    if (produtoIndex === -1) {
      return res.status(404).json({ mensagem: "Produto não encontrado" });
    }

    produtos.splice(produtoIndex, 1);

    return res.status(200).json({ mensagem: "Produto removido com sucesso" });
  }
}


export default ProdutoController;