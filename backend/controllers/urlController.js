const Url = require('../models/Url');
const { nanoid } = require('nanoid');

exports.shortenUrl = async (req, res) => {
  const { originalUrl } = req.body;
  const shortCode = nanoid(6);
  const url = await Url.create({ originalUrl, shortCode });
res.json({ shortUrl: `http://url-shortener-env.eba-iwsibhw5.ap-southeast-2.elasticbeanstalk.com/${shortCode}` });
};

exports.redirectUrl = async (req, res) => {
  const url = await Url.findOne({ shortCode: req.params.code });
  if (!url) return res.status(404).json({ error: 'URL not found' });
  res.redirect(url.originalUrl);
};
