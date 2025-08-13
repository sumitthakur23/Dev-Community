const Profile = require('../models/profileModel');

const createProfile = async (req, res) => {
    try {
        const { imageurl, summary, skills, workExperience, linkedinUrl, githubUrl, CondingPlatforms, resumeUrl } = req.body;

        if (!imageurl || !summary || !skills || !workExperience || !linkedinUrl || !githubUrl || !CondingPlatforms || !resumeUrl) {
            return res.status(400).json({ error: 'All fields are required' });
        }
        const newProfile = new Profile({
            userId: req.user[0]._id, 
            imageurl,
            summary,
            skills,
            workExperience,
            linkedinUrl,
            githubUrl,
            CondingPlatforms,
            resumeUrl
        });
        const data = await newProfile.save();
        res.status(201).json({
            message: 'Profile created successfully',
            data
        });
    } catch (error) {
        res.status(500).json({ error: 'Server error', details: error.message });
    }
};



const getProfile = async (req, res) => {
    try {
        const profiles = await Profile.find({});
        res.status(200).json({ message: 'Profile retrieved successfully', data: profiles });
    } catch (error) {
        res.status(500).json({ error: 'Server error', details: error.message });
    }
};

module.exports = { createProfile, getProfile };
