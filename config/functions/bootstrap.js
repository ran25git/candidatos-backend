module.exports = async () => {
  const role = await strapi
    .query('plugin::users-permissions.role')
    .findOne({ where: { type: 'public' } });

  if (!role) {
    strapi.log.error('No se encontró el rol Public');
    return;
  }

  // Agregar permisos para 'find' y 'findOne' en candidato
  await strapi.query('plugin::users-permissions.permission').createMany({
    data: [
      {
        action: 'api::candidato.find',
        role: role.id,
        enabled: true,
        policy: '',
      },
      {
        action: 'api::candidato.findOne',
        role: role.id,
        enabled: true,
        policy: '',
      },
    ],
  });
  strapi.log.info('Permisos para candidato actualizados para rol Public');
};
