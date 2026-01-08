var express = require('express');
var router = express.Router();
const { ObjectId } = require('mongodb');

router.get('/:id', async function(req, res, next) {
  try {
    const db = req.app.locals.db;
    const idDoProduto = req.params.id;
    const produto = await db.collection('produtos').findOne({ _id: new ObjectId(idDoProduto) });
    if (!produto) {
      return res.status(404).send("Produto não encontrado");
    }
    res.render('product', { produto: produto });
  } catch (err) {
    console.error(err);
    res.status(500).send("Erro ao carregar o produto");
  }
});

module.exports = router;