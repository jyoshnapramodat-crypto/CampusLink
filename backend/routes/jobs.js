const router  = require('express').Router();
const Job     = require('../models/Job');
const protect = require('../middleware/auth');

/* GET all jobs — public */
router.get('/', async (req, res) => {
  try {
    const jobs = await Job.find().sort('-createdAt');
    res.json(jobs);
  } catch (err) { res.status(500).json({ error: err.message }); }
});

/* GET single job */
router.get('/:id', async (req, res) => {
  try {
    const job = await Job.findById(req.params.id);
    if (!job) return res.status(404).json({ error: 'Job not found' });
    res.json(job);
  } catch (err) { res.status(500).json({ error: err.message }); }
});

/* POST create job — recruiter only */
router.post('/', protect, async (req, res) => {
  try {
    if (req.user.role !== 'recruiter') return res.status(403).json({ error: 'Only recruiters can post jobs' });
    const job = await Job.create({ ...req.body, recruiterId: req.user.userId });
    res.json(job);
  } catch (err) { res.status(500).json({ error: err.message }); }
});

/* PATCH update job — recruiter only */
router.patch('/:id', protect, async (req, res) => {
  try {
    const job = await Job.findById(req.params.id);
    if (!job) return res.status(404).json({ error: 'Job not found' });
    if (job.recruiterId.toString() !== req.user.userId && req.user.role !== 'head')
      return res.status(403).json({ error: 'Not authorized' });
    const updated = await Job.findByIdAndUpdate(req.params.id, req.body, { new: true });
    res.json(updated);
  } catch (err) { res.status(500).json({ error: err.message }); }
});

/* DELETE job — recruiter or head */
router.delete('/:id', protect, async (req, res) => {
  try {
    const job = await Job.findById(req.params.id);
    if (!job) return res.status(404).json({ error: 'Job not found' });
    if (job.recruiterId.toString() !== req.user.userId && req.user.role !== 'head')
      return res.status(403).json({ error: 'Not authorized' });
    await Job.findByIdAndDelete(req.params.id);
    res.json({ message: 'Job deleted' });
  } catch (err) { res.status(500).json({ error: err.message }); }
});

module.exports = router;
