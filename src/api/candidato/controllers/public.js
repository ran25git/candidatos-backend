'use strict';

module.exports = {
  async publicFind(ctx) {
    const data = await strapi.entityService.findMany('api::candidato.candidato', {
      populate: { imageCAndidato: true },
    });

    ctx.body = data;
  },

  async publicFindOne(ctx) {
    const { id } = ctx.params;
    const data = await strapi.entityService.findOne('api::candidato.candidato', id, {
      populate: { imageCAndidato: true },
    });

    ctx.body = data;
  }
};
