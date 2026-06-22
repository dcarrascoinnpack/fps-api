require('dotenv').config();

function apiKeyAuth(req, res, next) {
  const expectedApiKey = process.env.API_KEY;

  if (!expectedApiKey) {
    return next();
  }

  const apiKey = req.header('x-api-key');

  if (!apiKey || apiKey !== expectedApiKey) {
    return res.status(401).json({
      ok: false,
      message: 'No autorizado'
    });
  }

  next();
}

module.exports = apiKeyAuth;

