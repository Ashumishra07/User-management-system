exports.isValidEmail = (email) => {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
};

exports.isStrongPassword = (password) => {
  return typeof password === 'string' && password.length >= 6;
};
