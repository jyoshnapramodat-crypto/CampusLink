const router  = require('express').Router();
const Notif   = require('../models/Notification');
const protect = require('../middleware/auth');

/* GET user's notifications */
router.get('/', protect, async (req, res) => {
  try {
    const notifs = await Notif.find({ userId: req.user.userId }).sort('-time');
    res.json(notifs);
  } catch (err) { res.status(500).json({ error: err.message }); }
});

/* PATCH mark all read */
router.patch('/read-all', protect, async (req, res) => {
  try {
    await Notif.updateMany({ userId: req.user.userId }, { read: true });
    res.json({ message: 'All notifications marked as read' });
  } catch (err) { res.status(500).json({ error: err.message }); }
});

/* PATCH mark one read */
router.patch('/:id/read', protect, async (req, res) => {
  try {
    const n = await Notif.findByIdAndUpdate(req.params.id, { read: true }, { new: true });
    res.json(n);
  } catch (err) { res.status(500).json({ error: err.message }); }
});

module.exports = router;
