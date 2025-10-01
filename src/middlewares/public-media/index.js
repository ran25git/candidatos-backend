module.exports = (config, { strapi }) => {
  return async (ctx, next) => {
    if (ctx.request.url.startsWith('/uploads')) {
      // Permitimos el acceso público a archivos en /uploads
      return await next();
    }
    await next();
  };
};
