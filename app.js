const express = require('express');
const bodyParser = require('body-parser');
const sequelize = require('./config/db');
const workoutRoutes = require('./routes/workoutRoutes');

const app = express();

app.use(bodyParser.json());

app.set('view engine', 'ejs');

app.use('/workouts', workoutRoutes);

sequelize.sync()
.then(() => {
 app.listen(3000, () => {
  console.log('Servidor corriendo');
 });
});

app.get('/', (req, res) => {
 res.render('index');
});

app.get('/create', (req, res) => {
 res.render('create');
});

app.get('/edit/:id', (req, res) => {
 res.render('edit');
});