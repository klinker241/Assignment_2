const profiles = [
    {
        id: 1,
        name: "Alex Morgan",
        email: "alex@example.com",
        title: "Software Developer",
        bio: "Interested in web development."
    }
];

let nextId = 2;

function getAll() {
    return profiles;
}

function getById(id) {
    return profiles.find(profile => profile.id === id);
}

function create(data) {
    const profile = {
        id: nextId++,
        name: data.name,
        email: data.email,
        title: data.title,
        bio: data.bio
    };

    profiles.push(profile);
    return profile;
}

function update(id, data) {
    const profile = getById(id);

    if (!profile) {
        return null;
    }

    profile.name = data.name;
    profile.email = data.email;
    profile.title = data.title;
    profile.bio = data.bio;

    return profile;
}

function remove(id) {
    const index = profiles.findIndex(
        profile => profile.id === id
    );

    if (index === -1) {
        return false;
    }

    profiles.splice(index, 1);
    return true;
}

module.exports = {
    getAll,
    getById,
    create,
    update,
    remove
};