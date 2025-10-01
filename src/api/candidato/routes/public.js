'use strict';

module.exports = {
  routes: [
    {
      method: 'GET',
      path: '/public/candidatos',
      handler: 'public.publicFind',
      config: {
        auth: false,
      },
    },
    {
      method: 'GET',
      path: '/public/candidatos/:id',
      handler: 'public.publicFindOne',
      config: {
        auth: false,
      },
    },
  ],
};
