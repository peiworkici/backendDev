import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';
import User from '../models/User.js';

function validateEmail(email) { 
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

const signup = (req, res, next) => {
  console.log(req.body);
  if (!req.body.email || !req.body.password || !req.body.firstName || !req.body.lastName) {
    return res.status(400).json({ error: 'Missing parameters' });
  }
  if (!validateEmail(req.body.email)) { 
    return res.status(400).json({ error: 'Invalid email format. Please specify a valid email' });
  }
  bcrypt.hash(req.body.password, 10)
    .then(hash => {
      const user = new User({
          firstName : req.body.firstName,
          lastName : req.body.lastName,
          email : req.body.email,
          password : hash,
      });
      user.save()
        .then(() => res.status(201).json({ message: 'User created !'}))
        .catch(error => res.status(400).json({ error }));
    })
    .catch(error => res.status(500).json({ error }));

};

const login = async (req, res) => {

  if(!req.body.email || !req.body.password) {
    return res.status(400).json({ error: 'Missing parameters' });
  }
  const { email, password } = req.body;
  console.log(password);
  const user = await User.findOne({ email })
  console.log(user);
  if (user) {
    if (await bcrypt.compare(password, user.password)) {
      res.status(200).json({
        token: jwt.sign({ userId: user._id }, 'RANDOM_TOKEN_SECRET',{ expiresIn: '24h' })
      });
     return;
    }
  }
  res.status(401).json({status: false, message: 'Wrong email/password'});
};

const getUser = async (req, res) => {
 //const userId =  req.auth.userId;
  // GET /api/user/:email
  const email = req.params.email;
  console.log(email);
  if(!email){
    return res.status(400).json({error: "don't have email"}) ;
  }
  const user = await User.findOne({ email });
  //const user = await User.findById(userId);
  console.log(user);
  if(user){
    res.json({user});
  }else{
    res.status(404).json({error: "user not found"})
  }
}
 const deleteUser = async (req, res) => {
  const userId =  req.auth.userId;
  try {
    await User.deleteOne({ _id: userId });
    res.status(200).json({ message: 'User Deleted!' });
  } catch (error) {
    res.status(400).json({ error });
  }
}

export default {signup, login, getUser};