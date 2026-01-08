var express = require('express');
var router = express.Router();

router.get('/', function(req, res, next) {
  res.render('login', { title: 'VS Confecções', erro: null });
  console.log("route /login accessed");
});

router.post('/auth', function(req, res) {
  const { username, password } = req.body;

  const USUARIO_ADM = "admin@gmail.com";
  const SENHA_ADM = "vs9788"; 

  if (username === USUARIO_ADM && password === SENHA_ADM) {
    req.session.logado = true;
    res.redirect('/catalogo');
  } else {
    res.render('login', { title: 'VS Confecções', erro: 'Usuário ou senha incorretos!' });
  }
});

router.get('/logout', function(req, res) {
  req.session.destroy();
  res.redirect('/login');
});

module.exports = router;