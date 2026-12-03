module.exports = function handler(req, res) {
  if (req.method !== 'GET') {
    res.setHeader('Allow', 'GET')
    return res.status(405).json({ error: 'Method not allowed' })
  }

  const key = process.env.key_3
  if (!key) {
    return res.status(503).json({ error: 'Ad unit is not configured' })
  }

  res.setHeader('Cache-Control', 'no-store')
  return res.status(200).json({ key })
}
