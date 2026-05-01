const Joi = require('joi');

const registerSchema = Joi.object({
  name: Joi.string().min(2).required(),
  email: Joi.string().email().required(),
  password: Joi.string().min(6).required()
});

const loginSchema = Joi.object({
  email: Joi.string().email().required(),
  password: Joi.string().required()
});

const projectSchema = Joi.object({
  name: Joi.string().required(),
  description: Joi.string(),
  members: Joi.array().items(Joi.string())
});

const taskSchema = Joi.object({
  title: Joi.string().required(),
  description: Joi.string(),
  status: Joi.string().valid('todo', 'in-progress', 'review', 'done'),
  priority: Joi.string().valid('low', 'medium', 'high'),
  assigneeId: Joi.string(),
  dueDate: Joi.date()
});

const validate = (schema) => {
  return (req, res, next) => {
    const { error } = schema.validate(req.body);
    if (error) {
      return res.status(400).json({ message: error.details[0].message });
    }
    next();
  };
};

module.exports = {
  registerSchema,
  loginSchema,
  projectSchema,
  taskSchema,
  validate
};
