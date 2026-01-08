var express = require('express');
var router = express.Router();
var { ObjectId } = require('mongodb');

router.get('/:id', async function(req, res) {
  if (!req.session.logado) return res.redirect('/login');

  try {
    const db = req.app.locals.db;
    const id = req.params.id;
    const produto = await db.collection('produtos').findOne({ _id: new ObjectId(id) });

    res.render('edit', { title: 'Editar Produto', produto: produto });
  } catch (err) {
    res.status(500).send("Erro ao carregar produto.");
  }
  console.log("route /edit/:id accessed");
});

router.post('/:id', async function(req, res) {
  if (!req.session.logado) return res.redirect('/login');

  try {
    const db = req.app.locals.db;
    const id = req.params.id;
    const { nome, preco, descricao, categoria, imagem, tamanho } = req.body;

    await db.collection('produtos').updateOne(
      { _id: new ObjectId(id) },
      {
        $set: {
          nome: nome,
          preco: parseFloat(preco),
          descricao: descricao,
          categoria: categoria,
          imagem: imagem,
          tamanho: tamanho
        }
      }
    );

    res.redirect('/catalogo');
  } catch (err) {
    res.status(500).send("Erro ao atualizar.");
  }
});

module.exports = router;