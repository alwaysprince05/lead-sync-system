const isEmail = (v) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v);

export const validateCreateNote = (req, res, next) => {
  const { leadEmail, note, generateSummary, summary } = req.body || {};
  if (!leadEmail || typeof leadEmail !== 'string' || !isEmail(leadEmail)) {
    return res.status(400).json({ success: false, message: 'Valid leadEmail is required' });
  }
  if (!note || typeof note !== 'string' || !note.trim()) {
    return res.status(400).json({ success: false, message: 'Note is required' });
  }
  if (generateSummary !== undefined && typeof generateSummary !== 'boolean') {
    return res.status(400).json({ success: false, message: 'generateSummary must be boolean' });
  }
  if (summary !== undefined && typeof summary !== 'string') {
    return res.status(400).json({ success: false, message: 'summary must be a string' });
  }
  next();
};

export const validateGenerateSummary = (req, res, next) => {
  const { note } = req.body || {};
  if (!note || typeof note !== 'string' || !note.trim()) {
    return res.status(400).json({ success: false, message: 'Note is required' });
  }
  next();
};
