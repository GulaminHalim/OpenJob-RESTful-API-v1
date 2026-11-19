import Joi from 'joi';

const jobSchema = Joi.object({
  company_id: Joi.string().trim().required(),

  category_id: Joi.string().trim().allow('', null).optional(),

  title: Joi.string().trim().min(2).max(150).required(),

  description: Joi.string().trim().required(),

  job_type: Joi.string()
    .valid('full-time', 'part-time', 'contract', 'internship', 'freelance')
    .required(),

  experience_level: Joi.string()
    .valid('entry-level', 'junior', 'mid', 'senior', 'lead')
    .required(),

  location_type: Joi.string().valid('remote', 'onsite', 'hybrid').required(),

  location_city: Joi.string().trim().max(100).optional().allow(null),

  salary_min: Joi.number().integer().min(0).allow(null).optional(),

  salary_max: Joi.number().integer().min(0).allow(null).optional(),

  is_salary_visible: Joi.boolean().optional(),

  status: Joi.string().valid('open', 'close', 'draft').required(),
}).custom((value, helpers) => {
  if (
    value.salary_min != null &&
    value.salary_max != null &&
    value.salary_min > value.salary_max
  ) {
    return helpers.error('any.invalid');
  }

  return value;
});

export default jobSchema;
