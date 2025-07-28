import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';
import { users } from '../utils/users.js';

const SECRET_KEY = 'Z9@dL!v72^qKx3G8';

export const signup = async (req, res) => {
  const { name, email, password } = req.body;

  const existingUser = users.find(u => u.email === email);
  if (existingUser) {
    return res.status(400).json({ message: 'User already exists' });
  }

  const hashedPassword = await bcrypt.hash(password, 10);
  const newUser = { id: Date.now(), name, email, password: hashedPassword };

  users.push(newUser);

  res.status(201).json({ message: 'Signup successful' });
};

export const login = async (req, res) => {
  const { email, password } = req.body;

  const user = users.find(u => u.email === email);
  if (!user) {
    return res.status(404).json({ message: 'User not found' });
  }

  const isMatch = await bcrypt.compare(password, user.password);
  if (!isMatch) {
    return res.status(401).json({ message: 'Invalid password' });
  }

  const token = jwt.sign({ id: user.id, email: user.email }, SECRET_KEY, { expiresIn: '1h' });

  res.json({ message: 'Login successful', token });
};

export const protectedRoute = (req, res) => {
  res.json({ message: 'You are authorized', user: req.user });
};
