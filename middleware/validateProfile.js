function validateProfile(req, res, next) {
    const { name, email, title, bio } = req.body || {};

    const fields = [name, email, title, bio];

    const invalid = fields.some(
        field => typeof field !== "string" ||
                 field.trim() === ""
    );

    if (invalid) {
        return res.status(400).json({
            error: "All profile fields are required"
        });
    }

    if (!email.includes("@")) {
        return res.status(400).json({
            error: "Invalid email"
        });
    }

    next();
}

module.exports = validateProfile;