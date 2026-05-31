const { User } = require('../models/user.model');

async function getAll(req, res) {
  try {
    res.json(await User.find());
  } catch (err) {
    res.status(500).json({ error: 'Failed to fetch users.' });
  }
}

async function getById(req, res) {
  try {
    const user = await User.findById(req.params.id);
    if (!user) return res.status(404).json({ error: 'User not found.' });
    res.json(user);
  } catch (err) {
    res.status(500).json({ error: 'Failed to fetch user.' });
  }
}

async function deleteById(req, res) {
  try {
    const deleted = await User.findByIdAndDelete(req.params.id);
    if (!deleted) return res.status(404).json({ error: 'User not found.' });
    res.json({ message: 'User deleted.' });
  } catch (err) {
    res.status(500).json({ error: 'Failed to delete user.' });
  }
}

async function create(req, res) {
  try {
    const { name, username, email, phone, website } = req.body;
    if (!name || !username || !email) {
      return res.status(400).json({ error: 'Name, username in email so obvezni.' });
    }
    const user = await User.create({ name, username, email, phone, website });
    res.status(201).json(user);
  } catch (err) {
    res.status(500).json({ error: 'Failed to create user.' });
  }
}

module.exports = { getAll, getById, deleteById, create };
