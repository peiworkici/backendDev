import express from 'express';
import mongoose from "mongoose";
import cors from 'cors';
import router from './routes/router.js';
import auth from './middleware/auth.js';
import dotenv from 'dotenv';
dotenv.config();

const app = express();

// Autoriser tous les domaines (ou configurer un domaine spécifique)
app.use(cors());

const url = `mongodb+srv://kmadou019:${process.env.MONGODB_PASSWORD}@cluster0.pvcznuk.mongodb.net/?retryWrites=true&w=majority&appName=Cluster0`;

mongoose.connect(url,
    { useNewUrlParser: true,
        useUnifiedTopology: true })
    .then(() => console.log('Connexion à MongoDB réussie !'))
    .catch(() => console.log('Connexion à MongoDB échouée !'));
app.use(express.json());

app.use((req,res,next)=>{
    res.header("Access-Control-Allow-Origin", "*");
    res.header("Access-Control-Allow-Headers", "Origin, X-Requested-With, Content-Type, Accept, authorization");
    res.setHeader('Access-Control-Allow-Methods', 'GET, POST, PUT, DELETE, PATCH, OPTIONS');
    next();
});
app.use('/api/', auth.verifyToken);

//app.use('/api', auth.verifyToken)
app.use("/", router);

export default app;
