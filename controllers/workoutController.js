const Workout = require('../models/Workout');

// Obtener todas las rutinas
exports.getAll = async (req, res) => {
 try {
  const workouts = await Workout.findAll();
  res.json(workouts);
 } catch (error) {
  res.status(500).json({
   error: error.message
  });
 }
};

// Crear rutina
exports.create = async (req, res) => {
 try {
  const { nombre, ejercicio, series, repeticiones, nivel } = req.body;

  if (!nombre || !ejercicio) {
   return res.status(400).json({
    error: 'Campos obligatorios'
   });
  }

  const workout = await Workout.create({
   nombre,
   ejercicio,
   series,
   repeticiones,
   nivel
  });

  res.status(201).json(workout);

 } catch (error) {
  res.status(500).json({
   error: error.message
  });
 }
};

// Actualizar rutina
exports.update = async (req, res) => {
 try {
  const workout = await Workout.findByPk(req.params.id);

  if (!workout) {
   return res.status(404).json({
    error: 'Rutina no encontrada'
   });
  }

  await workout.update(req.body);

  res.json({
   mensaje: 'Actualizada'
  });

 } catch (error) {
  res.status(500).json({
   error: error.message
  });
 }
};

// Eliminar rutina
exports.delete = async (req, res) => {
 try {
  const workout = await Workout.findByPk(req.params.id);

  if (!workout) {
   return res.status(404).json({
    error: 'Rutina no encontrada'
   });
  }

  await workout.destroy();

  res.json({
   mensaje: 'Eliminada'
  });

 } catch (error) {
  res.status(500).json({
   error: error.message
  });
 }
};