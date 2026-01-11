const Joi = require("joi");

module.exports.listingSchema = Joi.object({
  listing: Joi.object({
    title: Joi.string().required(),
    description: Joi.string().required(),
    location: Joi.string().required(),
    country: Joi.string().required(),
    price: Joi.number().min(0).required(),
    contact: Joi.string().required(),

    category: Joi.string()
      .valid("healing", "adventure", "party", "tradition")
      .required(),
      capacity: Joi.array()
      .items(Joi.number().min(1))
      .min(1).required(),

    image: Joi.alternatives()
      .try(
        Joi.object({
          url: Joi.string().allow("", null),
          filename: Joi.string().allow("", null),
        }),
        Joi.string().allow("", null)
      )
      .optional(),

    //  ADD THESE TWO LINES
    lat: Joi.number().allow("", null).optional(),
    lng: Joi.number().allow("", null).optional(),


    geometry: Joi.any().optional(),
    crowdScore: Joi.number().optional(),

  }).required(),
   deleteImages: Joi.array().items(Joi.string()).optional(),
});
module.exports.reviewSchema = Joi.object({
  review: Joi.object({
    rating: Joi.number().min(1).max(5).required(),
    comment: Joi.string().required(),
  }).required(),
});
