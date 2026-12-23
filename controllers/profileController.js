const Profile = require("../models/profileModel");

function getAllProfiles(req, res, next) {
    try {
        const profiles = Profile.getAll();

        res.status(200).json(profiles);
    } catch (error) {
        next(error);
    }
}

function getProfile(req, res, next) {
    try {
        const id = Number(req.params.id);
        const profile = Profile.getById(id);

        if (!profile) {
            return res.status(404).json({
                error: "Profile not found"
            });
        }

        res.status(200).json(profile);
    } catch (error) {
        next(error);
    }
}

function createProfile(req, res, next) {
    try {
        const profile = Profile.create(req.body);

        res.status(201).json(profile);
    } catch (error) {
        next(error);
    }
}

function updateProfile(req, res, next) {
    try {
        const id = Number(req.params.id);
        const profile = Profile.update(id, req.body);

        if (!profile) {
            return res.status(404).json({
                error: "Profile not found"
            });
        }

        res.status(200).json(profile);
    } catch (error) {
        next(error);
    }
}

function deleteProfile(req, res, next) {
    try {
        const id = Number(req.params.id);
        const deleted = Profile.remove(id);

        if (!deleted) {
            return res.status(404).json({
                error: "Profile not found"
            });
        }

        res.status(200).json({
            message: "Profile deleted successfully"
        });
    } catch (error) {
        next(error);
    }
}

module.exports = {
    getAllProfiles,
    getProfile,
    createProfile,
    updateProfile,
    deleteProfile
};