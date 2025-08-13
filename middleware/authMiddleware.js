const jwt = require("jsonwebtoken");
const User = require("../models/userModel");
const e = require("express");

const authMiddleware = async (req, res, next) => {
    const { authorization } = req.headers;

    const token = authorization.split(" ")[1];

    const userData = jwt.verify(token, process.env.JWT_SECRET);
    if (!userData) {
        return res.status(401).json({ message: "User not found" });
    }
    
    const { _id } = userData;
    console.log("User ID:", _id);

    const user = await User.find({ _id });
    if (user.length == 0) {
        return res.status(401).json({ message: "Unauthorized" });
    }
    req.user = user[0];


    next();
};

module.exports = authMiddleware;
