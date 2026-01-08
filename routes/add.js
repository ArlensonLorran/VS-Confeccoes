var express = require('express');
var router = express.Router();

router.get('/', function(req, res) {
  if (!req.session.logado) return res.redirect('/login');
  res.render('add', { title: 'Adicionar Produto' });
});

router.post('/', async function(req, res) {
  if (!req.session.logado) return res.redirect('/login');

  try {
    const db = req.app.locals.db;
    const { nome, preco, descricao, categoria, imagem, tamanho } = req.body;

    const novoProduto = {
      nome: nome,
      preco: parseFloat(preco),
      descricao: descricao,
      categoria: categoria,
      imagem: imagem,
      tamanho: tamanho,
      dataCriacao: new Date()
    };

    await db.collection('produtos').insertOne(novoProduto);

    console.log("New product added");
    res.redirect('/catalogo');
  } catch (err) {
    console.error("Erro ao adicionar:", err);
    res.status(500).send("Erro ao cadastrar produto.");
  }
});

module.exports = router;