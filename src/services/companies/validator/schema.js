import Joi from 'joi';

const companyPayloadSchema = Joi.object({
  name: Joi.string().trim().min(2).max(100).required(),
  location: Joi.string().trim().max(150).required(),
  description: Joi.string().trim().max(1000),
});

export default companyPayloadSchema;
