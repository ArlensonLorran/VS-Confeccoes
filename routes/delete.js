var express = require('express');
var router = express.Router();
var { ObjectId } = require('mongodb');

router.get('/:id', async function(req, res) {
  try {
    if (!req.session.logado) {
      return res.redirect('/login');
    }
    const db = req.app.locals.db;
    const id = req.params.id;
    await db.collection('produtos').deleteOne({ _id: new ObjectId(id) });
    console.log(`Produto ${id} excluído com sucesso.`);
    res.redirect('/catalogo');
  } catch (err) {
    console.error("Erro ao excluir produto:", err);
    res.status(500).send("Erro ao excluir o produto.");
  }
});

module.exports = router;