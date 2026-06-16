const router  = require('express').Router();
const bcrypt  = require('bcryptjs');
const jwt     = require('jsonwebtoken');
const multer  = require('multer');
const User    = require('../models/User');

const upload = multer({ dest: 'uploads/' });

/* ── REGISTER ── */
router.post('/register', upload.single('resume'), async (req, res) => {
  try {
    const data = { ...req.body };
    const exists = await User.findOne({ email: data.email });
    if (exists) return res.status(400).json({ error: 'Email already registered' });

    data.pwd = await bcrypt.hash(data.pwd, 10);
    if (req.file) data.resumePath = req.file.path;
    if (data.skills && typeof data.skills === 'string') {
      try { data.skills = JSON.parse(data.skills); } catch { data.skills = []; }
    }

    const user = await User.create(data);
    res.json({ message: 'Account created', userId: user._id });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

/* ── LOGIN ── */
router.post('/login', async (req, res) => {
  try {
    const { email, pwd, role } = req.body;
    const user = await User.findOne({ email: email.toLowerCase(), role });
    if (!user) return res.status(401).json({ error: 'Invalid credentials' });

    const match = await bcrypt.compare(pwd, user.pwd);
    if (!match) return res.status(401).json({ error: 'Invalid credentials' });

    const token = jwt.sign(
      { userId: user._id, role: user.role },
      process.env.JWT_SECRET,
      { expiresIn: '7d' }
    );
    res.json({
      token,
      user: {
        id:    user._id,
        name:  user.name || user.fname,
        fname: user.fname,
        lname: user.lname,
        role:  user.role,
        email: user.email,
        skills: user.skills,
        uni:   user.uni,
        phone: user.phone,
        loc:   user.loc,
        pin:   user.pin,
        company: user.company,
        additionalFilled: user.additionalFilled
      }
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

/* ── RESET PASSWORD ── */
router.post('/reset-password', async (req, res) => {
  try {
    const { email, role, newPwd } = req.body;
    const user = await User.findOne({ email: email.toLowerCase(), role });
    if (!user) return res.status(404).json({ error: 'Account not found' });
    user.pwd = await bcrypt.hash(newPwd, 10);
    await user.save();
    res.json({ message: 'Password reset successfully' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

/* ── GET PROFILE (self) ── */
router.get('/me', require('../middleware/auth'), async (req, res) => {
  try {
    const user = await User.findById(req.user.userId).select('-pwd');
    if (!user) return res.status(404).json({ error: 'User not found' });
    res.json(user);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

/* ── UPDATE PROFILE ── */
router.patch('/me', require('../middleware/auth'), async (req, res) => {
  try {
    const allowed = ['fname','lname','name','phone','loc','skills','prefRoles','intCompanies','exp','expYears','internship','additionalFilled'];
    const updates = {};
    allowed.forEach(k => { if (req.body[k] !== undefined) updates[k] = req.body[k]; });
    const user = await User.findByIdAndUpdate(req.user.userId, updates, { new: true }).select('-pwd');
    res.json(user);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

/* ── GET ALL STUDENTS (head only) ── */
router.get('/students', require('../middleware/auth'), async (req, res) => {
  try {
    if (req.user.role !== 'head') return res.status(403).json({ error: 'Forbidden' });
    const students = await User.find({ role: 'student' }).select('-pwd');
    res.json(students);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
