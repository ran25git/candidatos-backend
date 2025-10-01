'use strict';

module.exports = {
  routes: [
    {
      method: 'GET',
      path: '/candidatoes',
      handler: 'api::candidato.candidato.find',
      config: {
        auth: false, // Esto hace que sea público
      },
    },
    {
      method: 'GET',
      path: '/candidatoes/:id',
      handler: 'api::candidato.candidato.findOne',
      config: {
        auth: false, // También público
      },
    },
  ],
};
