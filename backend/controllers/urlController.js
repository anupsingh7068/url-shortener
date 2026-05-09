const Url = require('../models/Url');
const { nanoid } = require('nanoid');

exports.shortenUrl = async (req, res) => {
  const { originalUrl } = req.body;
  const shortCode = nanoid(6);
  const url = await Url.create({ originalUrl, shortCode });
  res.json({ shortUrl: `http://localhost:5000/${shortCode}` });
};

exports.redirectUrl = async (req, res) => {
  const url = await Url.findOne({ shortCode: req.params.code });
  if (!url) return res.status(404).json({ error: 'URL not found' });
  res.redirect(url.originalUrl);
};
