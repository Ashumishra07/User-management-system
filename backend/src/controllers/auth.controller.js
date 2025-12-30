const authService = require('../services/auth.service');

exports.signup = async (req, res) => {
  try {
    const data = await authService.signup(req.body);
    res.status(201).json({ success:true, message:data });
  } catch (err) {
    res.status(400).json({ success:false, message: err.message });
  }
};

exports.login = async (req, res) => {
  try {
    const data = await authService.login(req.body);
    res.json({ success:true, message:data });
  } catch (err) {
    res.status(400).json({ success:false, message: err.message });
  }
};

exports.logout = async (req, res) => {
  // JWT logout is handled client-side
  res.json({ success:true, message: 'Logged out successfully' });
};
