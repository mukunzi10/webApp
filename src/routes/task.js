const express = require('express');
const {
  getTodos,
  createTodo,
  markDone,
  deleteTodo
} = require('../controllers/tasks');

const router = express.Router();

router.get('/', getTodos);
router.post('/', createTodo);
router.put('/:id', markDone);
router.delete('/:id', deleteTodo);

module.exports = router;
