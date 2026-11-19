import Joi from 'joi';

const categoryPayloadSchema = Joi.object({
  name: Joi.string().trim().min(2).max(100).required(),
});

export default categoryPayloadSchema;
