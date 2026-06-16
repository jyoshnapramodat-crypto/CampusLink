const router  = require('express').Router();
const App     = require('../models/Application');
const Job     = require('../models/Job');
const Notif   = require('../models/Notification');
const protect = require('../middleware/auth');

/* GET applications — filtered by role */
router.get('/', protect, async (req, res) => {
  try {
    let query = {};
    if (req.user.role === 'student')   query.studentId  = req.user.userId;
    if (req.user.role === 'recruiter') query.recruiterId = req.user.userId;
    // head sees all
    const apps = await App.find(query).sort('-appliedAt');
    res.json(apps);
  } catch (err) { res.status(500).json({ error: err.message }); }
});

/* POST apply to job — student only */
router.post('/', protect, async (req, res) => {
  try {
    if (req.user.role !== 'student') return res.status(403).json({ error: 'Only students can apply' });
    const existing = await App.findOne({ jobId: req.body.jobId, studentId: req.user.userId });
    if (existing) return res.status(400).json({ error: 'Already applied to this job' });

    const app = await App.create({
      ...req.body,
      studentId: req.user.userId,
      currentRound: 0,
      roundResults: []
    });

    // Notify student
    await Notif.create({ userId: req.user.userId, title: 'Application Submitted!', msg: `You applied for ${app.role} at ${app.company}.`, icon: '📋', type: 'applied' });
    res.json(app);
  } catch (err) { res.status(500).json({ error: err.message }); }
});

/* PATCH update application status (recruiter changes) */
router.patch('/:id/status', protect, async (req, res) => {
  try {
    const app = await App.findById(req.params.id);
    if (!app) return res.status(404).json({ error: 'Application not found' });

    const oldStatus = app.status;
    app.status = req.body.status;
    await app.save();

    // Notify student on status change
    const notifMap = {
      selected:    { title: '🎉 You\'ve been Selected!',    msg: `Congratulations! You were selected for ${app.role} at ${app.company}.`,       icon: '🎉' },
      rejected:    { title: 'Application Update',           msg: `Your application for ${app.role} at ${app.company} was not moved forward.`,     icon: '📢' },
      in_progress: { title: 'Application In Progress',      msg: `Your application for ${app.role} at ${app.company} is under review.`,           icon: '⏳' }
    };
    if (notifMap[app.status] && oldStatus !== app.status) {
      await Notif.create({ userId: app.studentId, ...notifMap[app.status] });
    }
    res.json(app);
  } catch (err) { res.status(500).json({ error: err.message }); }
});

/* PATCH round result — recruiter marks pass or fail for current round */
router.patch('/:id/round-result', protect, async (req, res) => {
  try {
    if (req.user.role !== 'recruiter') return res.status(403).json({ error: 'Only recruiters can update round results' });

    const app = await App.findById(req.params.id);
    if (!app) return res.status(404).json({ error: 'Application not found' });

    const job = await Job.findById(app.jobId);
    const totalRounds = job?.rounds || 3;
    const { result } = req.body;  // 'passed' | 'failed'
    const currentRound = app.currentRound || 0;
    const roundDescs = job?.roundDescs || [];
    const roundName = roundDescs[currentRound] || `Round ${currentRound + 1}`;

    if (!app.roundResults) app.roundResults = [];
    app.roundResults[currentRound] = result;

    if (result === 'failed') {
      app.status = 'rejected';
      await Notif.create({ userId: app.studentId, title: '❌ Round Result Update', msg: `You did not clear ${roundName} at ${app.company} for ${app.role}.`, icon: '❌' });
    } else {
      const nextRound = currentRound + 1;
      if (nextRound >= totalRounds) {
        app.status = 'selected';
        app.currentRound = nextRound;
        await Notif.create({ userId: app.studentId, title: '🎉 You\'ve been Selected!', msg: `Congratulations! You cleared all ${totalRounds} rounds and are selected for ${app.role} at ${app.company}!`, icon: '🎉' });
      } else {
        app.currentRound = nextRound;
        app.status = 'in_progress';
        const nextRoundName = roundDescs[nextRound] || `Round ${nextRound + 1}`;
        await Notif.create({ userId: app.studentId, title: `✅ Cleared ${roundName}!`, msg: `You passed ${roundName} at ${app.company}. Next: ${nextRoundName}.`, icon: '✅' });
      }
    }

    app.markModified('roundResults');
    await app.save();
    res.json(app);
  } catch (err) { res.status(500).json({ error: err.message }); }
});

/* GET analytics — head only */
router.get('/analytics/summary', protect, async (req, res) => {
  try {
    if (req.user.role !== 'head') return res.status(403).json({ error: 'Forbidden' });
    const apps = await App.find();
    const summary = {
      total:       apps.length,
      applied:     apps.filter(a => a.status === 'applied').length,
      in_progress: apps.filter(a => a.status === 'in_progress').length,
      selected:    apps.filter(a => a.status === 'selected').length,
      rejected:    apps.filter(a => a.status === 'rejected').length,
    };
    res.json(summary);
  } catch (err) { res.status(500).json({ error: err.message }); }
});

module.exports = router;
