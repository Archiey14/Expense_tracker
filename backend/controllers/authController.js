const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const { v4: uuidv4 } = require('uuid');
const { readUsers, writeUsers } = require('../utils/fileDB');

const JWT_SECRET = process.env.JWT_SECRET;

// Generate JWT token for a user id
const generateToken = (id) => {
  return jwt.sign({ id }, JWT_SECRET, { expiresIn: '7d' });
};

exports.signup = async (req, res) => {
  try {
    const { fullName, email, password } = req.body;
    const profileImageUrl = req.file ? `/uploads/${req.file.filename}` : null;

    // Basic presence checks (you already validate format on the frontend,
    // but never trust the client — validate again here)
    if (!fullName || !email || !password) {
      return res.status(400).json({ message: 'All fields are required' });
    }

    const users = readUsers();

    // Check if user already exists
    const existingUser = users.find((u) => u.email === email);
    if (existingUser) {
      return res.status(400).json({ message: 'Email already in use' });
    }

    // Hash the password before storing
    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);

    const newUser = {
      id: uuidv4(),
      fullName,
      email,
      password: hashedPassword,
      profileImageUrl,
      createdAt: new Date().toISOString(),
    };

    users.push(newUser);
    writeUsers(users);

    const token = generateToken(newUser.id);

    // Never send the password back, even hashed
    const { password: _, ...userWithoutPassword } = newUser;

    return res.status(201).json({
      user: userWithoutPassword,
      token,
    });
  } catch (err) {
    console.error(err);
    return res.status(500).json({ message: 'Server error', error: err.message });
  }
};

exports.login = async(req,res)=>{
 try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({ message: 'Email and password are required' });
    }
 
    const users = readUsers();
    const user = users.find((u) => u.email === email);

    if (!user) {
      return res.status(400).json({ message: 'Invalid email or password' });
    }
 
    const isMatch = await bcrypt.compare(password, user.password);

    if (!isMatch) {
      return res.status(400).json({ message: 'Invalid email or password' });
    }
 
    const token = generateToken(user.id);
    const { password: _, ...userWithoutPassword } = user;
 
    return res.status(200).json({
      user: userWithoutPassword,
      token,
    });
  } catch (err) {
    console.error("LOGIN ERROR:", err);
    return res.status(500).json({ message: 'Server error', error: err.message });
}
}

exports.updateProfile = async (req, res) => {
  try {
    const { fullName, email } = req.body;
    const users = readUsers();
    const index = users.findIndex((u) => u.id === req.userId);

    if (index === -1) {
      return res.status(404).json({ message: 'User not found' });
    }

    // Only update fields that were actually sent
    if (fullName) users[index].fullName = fullName;
    if (email) users[index].email = email;
    if (req.file) users[index].profileImageUrl = `/uploads/${req.file.filename}`;

    writeUsers(users);

    const { password: _, ...userWithoutPassword } = users[index];
    return res.status(200).json(userWithoutPassword);
  } catch (err) {
    return res.status(500).json({ message: 'Server error', error: err.message });
  }
};

exports.getProfile = async (req, res) => {
  try {
    const users = readUsers();
    const user = users.find((u) => u.id === req.userId); // set by auth middleware
    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }
    const { password: _, ...userWithoutPassword } = user;
    return res.status(200).json(userWithoutPassword);
  } catch (err) {
    return res.status(500).json({ message: 'Server error', error: err.message });
  }
};