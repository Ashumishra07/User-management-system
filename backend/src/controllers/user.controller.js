const User = require('../models/User');
const bcrypt = require('bcryptjs');
// User and Admin management controller


// Get logged-in user profile


exports.me = async (req, res) => {
  const user = await User.findById(req.user._id).select('-password');

  if (!user) {
    return res.status(404).json({ success:false, message: 'User not found' });
  }

  res.status(200).json({ success:true, message:user });
};


// Update own profile
exports.updateMe = async (req, res) => {
  try {
    const { fullName, email } = req.body;

    if (!fullName || !email) {
      return res.status(400).json({ success:false, message: 'All fields are required' });
    }

    const updatedUser = await User.findByIdAndUpdate(
      req.user._id,
      { fullName, email },
      { new: true }
    ).select('-password');

    res.json({ success:true, message:updatedUser });
  } catch (err) {
    res.status(500).json({ success:false, message: 'Failed to update profile' });
  }
};

// Change password
exports.changePassword = async (req, res) => {
  try {
    const { password } = req.body;

    if (!password || password.length < 6) {
      return res.status(400).json({
        success:false,
        message: 'Password must be at least 6 characters long'
      });
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    await User.findByIdAndUpdate(req.user._id, {
      password: hashedPassword
    });

    res.json({ success:true, message: 'Password updated successfully' });
  } catch (err) {
    res.status(500).json({ success:false, message: 'Failed to change password' });
  }
};

// Admin: list all users

exports.adminList = async (req, res) => {
  try {
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 10;
    const skip = (page - 1) * limit;

    const users = await User.find()
      .select('-password')
      .skip(skip)
      .limit(limit)
      .sort({ createdAt: -1 });

    const total = await User.countDocuments();

    res.json({
      success:true,
      page,
      limit,
      total,
      totalPages: Math.ceil(total / limit),
      users
    });
  } catch (err) {
    res.status(500).json({ success:false, message: 'Failed to fetch users' });
  }
};

// Admin: activate/deactivate user
exports.updateStatus = async (req, res) => {
  try {
    const { status } = req.body;

    if (!['active', 'inactive'].includes(status)) {
      return res.status(400).json({ success:false, message: 'Invalid status' });
    }

    const user = await User.findByIdAndUpdate(
      req.params.id,
      { status },
      { new: true }
    ).select('-password');

    if (!user) {
      return res.status(404).json({ success:false, message: 'User not found' });
    }

    res.json({ success:true, message:user });
  } catch (err) {
    res.status(500).json({ success:false, message: 'Failed to update user status' });
  }
};
