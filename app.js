var createError = require('http-errors');
var express = require('express');
var path = require('path');
var cookieParser = require('cookie-parser');
var logger = require('morgan');
var PORT = 8000
var session = require('express-session');

var indexRouter = require('./routes/index');
var aboutRouter = require('./routes/about');
var catalogoRouter = require('./routes/catalogo');
var loginRouter = require('./routes/login');
var productRouter = require('./routes/product');
var deleteRouter = require('./routes/delete');
var editRouter = require('./routes/edit');
var addRouter = require('./routes/add');

var app = express();

const { MongoClient } = require('mongodb');
const uri = "mongodb+srv://lorran_db_user:ImnsPNnUl6uXyXey@cluster0.n6cacpo.mongodb.net/?appName=Cluster0";
const client = new MongoClient(uri);

async function connectDB() {
  try {
    await client.connect();
    console.log("Conectado ao MongoDB Atlas");
    app.locals.db = client.db('vs_confeccoes');
  } catch (err) {
    console.error("Erro ao conectar ao banco:", err);
  }
}
connectDB();

// view engine setup
app.set('views', path.join(__dirname, 'views'));
app.set('view engine', 'ejs');

app.use(logger('dev'));
app.use(express.json());
app.use(express.urlencoded({ extended: false }));
app.use(cookieParser());
app.use(express.static(path.join(__dirname, 'public')));
app.use(session({
  secret: 'fakepassword',
  resave: false,
  saveUninitialized: true
}));

app.use('/', indexRouter);
app.use('/catalogo', catalogoRouter);
app.use('/about', aboutRouter);
app.use('/login', loginRouter);
app.use('/product', productRouter);
app.use('/delete', deleteRouter);
app.use('/edit', editRouter);
app.use('/add', addRouter);

app.listen(PORT, () => {
    console.log(`http://localhost:${PORT}`);
});

// catch 404 and forward to error handler
app.use(function(req, res, next) {
  next(createError(404));
});

// error handler
app.use(function(err, req, res, next) {
  // set locals, only providing error in development
  res.locals.message = err.message;
  res.locals.error = req.app.get('env') === 'development' ? err : {};

  // render the error page
  res.status(err.status || 500);
  res.render('error');
});

module.exports = app;
