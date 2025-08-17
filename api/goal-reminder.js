export default async function handler(req, res) {

  if (req.method !== 'POST') return res.status(405).end();

  const { userId, remainingPages = 0 } = req.body || {};

  const msg = remainingPages > 0
    ? `Še ${remainingPages} strani do današnjega cilja!`
    : 'Cilj izpolnjen za danes bravo!';

  res.json({ reminder: msg, userId });
}
