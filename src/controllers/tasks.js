let todos = [];
let id = 1;

exports.getTodos = (req, res) => {
  res.json(todos);
};

exports.createTodo = (req, res) => {
  const todo = { id: id++, text: req.body.text, done: false };
  todos.push(todo);
  res.status(201).json(todo);
};

exports.markDone = (req, res) => {
  const todo = todos.find(t => t.id == req.params.id);
  if (!todo) return res.status(404).json({ error: 'Not found' });
  todo.done = true;
  res.json(todo);
};

exports.deleteTodo = (req, res) => {
  todos = todos.filter(t => t.id != req.params.id);
  res.status(204).send();
};
