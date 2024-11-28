import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';
import User from '../models/User.js';

function validateEmail(email) { 
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

const getAllUsers = async (req, res) => {
  try {
    const users = await User.find();
    res.json({users});
  } catch (error) {
    res.status(500).json({ error: "Failed to get the users",error });
  }
}

const signup = (req, res, next) => {
  //console.log(req.body);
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
        .catch(error => res.status(400).json({error: error, message: "User already exist" }));
    })
    .catch(error => res.status(500).json({ error }));

};

const login = async (req, res) => {

  if(!req.body.email || !req.body.password) {
    return res.status(400).json({ error: 'Missing parameters: you must specified the email and password' });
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
  const userId =  req.auth.userId;
  // GET /api/user/:email
  //const email = req.params.email;
  //console.log(email);
  //if(!email){
  //  return res.status(400).json({error: "don't have email"}) ;
  //}
  //const user = await User.findOne({ email });
  const user = await User.findById(userId);
  //console.log(user);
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

const updateUser = async (req, res) => {
  const userId =  req.auth.userId;
  if (!req.body.email || !req.body.password || !req.body.firstName || !req.body.lastName) {
    return res.status(400).json({ error: 'Missing parameters' });
  }
  //const targetUser = await User.findById(userId);
  const filter = { _id: userId };
    
    const options = { upsert: true };
    bcrypt.hash(req.body.password, 10)
      .then(hash => {
        const user = new User({
            firstName : req.body.firstName,
            lastName : req.body.lastName,
            email : req.body.email,
            password : hash,
        });
        user.updateOne(filter, user, options)
          .then(() => res.status(201).json({ message: 'User information updated successfully'}))
          .catch(error => res.status(400).json({ error }));
      })
      .catch(error => res.status(500).json({ error }));
}


/*const deleteUser =async (req, res) =>{ //delete one specific user information
  const userId =  req.auth.userId;
  //console.log(email);
  //const email = req.params.email;
  //if(!email){
  //  return res.status(400).json({error: "can't find the user that want to delete"}) ;
  //}
  //const user = await User.findById(userId);
  //console.log(user);
  const filter = { _id: userId };
  try{
    const result = await movies.deleteOne(user);
    //if(result){
    //  res.json({message: "User delete successfully"});
    //} else{
    //  res.status(500).json({error:"operation failure"})
    //}    
    if (result.deletedCount === 1) {
      res.json({message: "User delete successfully"});
    } else {
     res.status(500).json({error:"operation failure"});
      }
  }catch{
    res.status(404).json({error: "can't find the user that want to delete"})
  }
  
}
*/

export default {signup, login, getUser, updateUser, getAllUsers,deleteUser};