import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';
import { users } from '../utils/users.js';
import * as yup from 'yup';

const SECRET_KEY = 'Z9@dL!v72^qKx3G8';

const signupSchema = yup.object().shape({
  name: yup.string().required().min(2),
  email: yup.string().email().required(),
  password: yup.string().required().min(6),
});

const loginSchema = yup.object().shape({
  email: yup.string().email().required(),
  password: yup.string().required(),
});

export const signup = async (req, res) => {
  try {
    await signupSchema.validate(req.body);
  } catch (err) {
    return res.status(400).json({ message: err.message });
  }
  const { name, email, password } = req.body;

  const existingUser = users.find(u => u.email === email);
  if (existingUser) {
    return res.status(400).json({ message: 'User already exists' });
  }

  const hashedPassword = await bcrypt.hash(password, 10);
  // Assign 'admin' role to first user, 'user' to others
  const role = users.length === 0 ? 'admin' : 'user';
  const newUser = { id: Date.now(), name, email, password: hashedPassword, role };

  users.push(newUser);

  res.status(201).json({ message: 'Signup successful', role });
};

export const login = async (req, res) => {
  try {
    await loginSchema.validate(req.body);
  } catch (err) {
    return res.status(400).json({ message: err.message });
  }
  const { email, password } = req.body;

  const user = users.find(u => u.email === email);
  if (!user) {
    return res.status(404).json({ message: 'User not found' });
  }

  const isMatch = await bcrypt.compare(password, user.password);
  if (!isMatch) {
    return res.status(401).json({ message: 'Invalid password' });
  }

  // Include role in JWT
  const token = jwt.sign({ id: user.id, email: user.email, role: user.role }, SECRET_KEY, { expiresIn: '1h' });

  res.json({ message: 'Login successful', token, role: user.role });
};

export const protectedRoute = (req, res) => {
  res.json({ message: 'This is a protected route', user: req.user });
};

export const deleteUser = (req, res) => {
  const { id } = req.params;
  const userId = parseInt(id);
  
  const userIndex = users.findIndex(u => u.id === userId);
  if (userIndex === -1) {
    return res.status(404).json({ message: 'User not found' });
  }
  
  // Prevent deleting the last admin
  const user = users[userIndex];
  if (user.role === 'admin') {
    const adminCount = users.filter(u => u.role === 'admin').length;
    if (adminCount === 1) {
      return res.status(400).json({ message: 'Cannot delete the last admin user' });
    }
  }
  
  users.splice(userIndex, 1);
  res.json({ message: 'User deleted successfully' });
};

export const updateUserRole = (req, res) => {
  const { id } = req.params;
  const { role } = req.body;
  const userId = parseInt(id);
  
  if (!role || !['admin', 'user'].includes(role)) {
    return res.status(400).json({ message: 'Invalid role. Must be "admin" or "user"' });
  }
  
  const user = users.find(u => u.id === userId);
  if (!user) {
    return res.status(404).json({ message: 'User not found' });
  }
  
  // Prevent removing admin role from the last admin
  if (user.role === 'admin' && role === 'user') {
    const adminCount = users.filter(u => u.role === 'admin').length;
    if (adminCount === 1) {
      return res.status(400).json({ message: 'Cannot remove admin role from the last admin user' });
    }
  }
  
  user.role = role;
  res.json({ message: 'User role updated successfully', user: { id: user.id, name: user.name, email: user.email, role: user.role } });
};
