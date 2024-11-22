import jwt from 'jsonwebtoken';

const verifyToken = (req, res, next) => {
    
    console.log(req.headers.authorization);
    if (!req.headers.authorization || !req.headers.authorization.startsWith('Bearer ')) {
        return res.status(401).json({ error: 'You have to specify a token. You can get that by login' });
    }

    const token = req.headers.authorization.split(' ')[1];
    try {
        const decodedToken = jwt.verify(token, 'RANDOM_TOKEN_SECRET');
        console.log("decoded token ",decodedToken);

        const userId = decodedToken.userId;
        if (userId < 0) {
            return res.status(400).json({ error: 'Invalid user ID' });
        } 
        req.auth = {
            userId: userId
        };
        
        next();
    }
    catch (error) {
        console.log("error",error);
        return res.status(401).json({ error: error.message });
    }
    
    
    }

export default {verifyToken};