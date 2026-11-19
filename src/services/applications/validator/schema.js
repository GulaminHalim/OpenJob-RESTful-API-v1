import Joi from 'joi';

// Validasi POST /applications
const applicationSchema = Joi.object({
  user_id: Joi.string().trim().required(),
  job_id: Joi.string().trim().required(),
  status: Joi.string()
    .valid('pending', 'reviewing', 'accepted', 'rejected')
    .default('pending'),
});

// Validasi PUT /applications/:id
export const updateApplicationSchema = Joi.object({
  status: Joi.string()
    .valid('pending', 'reviewing', 'accepted', 'rejected')
    .required(),
});

export default applicationSchema;
