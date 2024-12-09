import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';
import User from '../models/User.js';

function validateEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}


// const getAllUsers = async (req, res) => {
//   try {
//     const users = await User.find();
//     res.json({ users });
//   } catch (error) {
//     res.status(500).json({ error: "Failed to get the users", error });
//   }
// };

const signup = (req, res, next) => {
  if (!req.body.email || !req.body.password || !req.body.firstName || !req.body.lastName) {
    return res.status(400).json({ error: "error", message: 'Missing parameters' });
  }
  if (!validateEmail(req.body.email)) {
    return res.status(400).json({ error: 'error', message: 'Invalid email format. Please specify a valid email' });
  }
  bcrypt.hash(req.body.password, 10)
    .then(hash => {
      const user = new User({
        firstName: req.body.firstName,
        lastName: req.body.lastName,
        email: req.body.email,
        password: hash,
      });
      user.save()
        .then(() => res.status(201).json({ message: 'User created !' }))
        .catch(error => res.status(400).json({ error: "error", message: "User already exist" }));
    })
    .catch(error => res.status(500).json({ error: "error", message: "Server problem" }));
};

const login = async (req, res) => {

  if (!req.body.email || !req.body.password) {
    return res.status(400).json({ error: "error", message: 'Missing parameters: you must specified the email and password' });
  }
  const { email, password } = req.body;
  const user = await User.findOne({ email });
  if (user) {
    if (await bcrypt.compare(password, user.password)) {
      res.status(200).json({
        token: jwt.sign({ userId: user._id }, 'RANDOM_TOKEN_SECRET', { expiresIn: '24h' })
      });
      return;
    }
  }
  res.status(401).json({ status: 'false', message: 'Wrong email/password' });

};

const getUser = async (req, res) => {
  const userId = req.auth.userId;

  const user = await User.findById(userId);
  if (user) {
    return res.json({ user });
  } else {
    return res.status(400).json({ error: "error", message: "Can't find user with this token" });
  }
}
const deleteUser = async (req, res) => {
  const userId = req.auth.userId;
  try {
    await User.deleteOne({ _id: userId });
    res.status(200).json({ message: 'User Deleted!' });
  } catch (error) {
    res.status(400).json({ error: "error", message: "Can't find user with this token" });
  }
}

const updateUser = async (req, res) => {  //bug with one token, the user can modify other's profile


  console.log("inside udate user");
  const userId = req.auth.userId;
  if (!req.body.email || !req.body.password || !req.body.firstName || !req.body.lastName) {
    return res.status(400).json({ error: "error", message:  'Missing parameters' });
  }
  const filter = { _id: userId };

  const options = { upsert: true };
  bcrypt.hash(req.body.password, 10)
    .then(hash => {
      const user = {
        $set: {
          firstName: req.body.firstName,
          lastName: req.body.lastName,
          email: req.body.email,
          password: hash
        }
      };
      User.updateOne(filter, user, options)
        .then(() => res.status(201).json({ message: 'User information updated successfully' }))
        .catch(error => res.status(400).json({ error }));
    })
    .catch(error => res.status(500).json({ error }));
}


export default { signup, login, getUser, updateUser, deleteUser };