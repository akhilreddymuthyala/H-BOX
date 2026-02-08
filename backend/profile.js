const { db } = require('./database');

const getProfile = (req, res) => {
    const userId = req.userId;
    db.get(
        'SELECT id, name, email, role, phone, address, vehicle_type, vehicle_number, operating_area, school_name, school_address, created_at FROM users WHERE id = ?',
        [userId],
        (err, user) => {
            if (err) return res.status(500).json({ error: err.message });
            if (!user) return res.status(404).json({ error: 'User not found' });
            res.json(user);
        }
    );
};

const updateProfile = (req, res) => {
    const userId = req.userId;
    const { name, phone, address, vehicle_type, vehicle_number, operating_area, school_name, school_address } = req.body;

    db.run(
        `UPDATE users SET
            name = COALESCE(?, name),
            phone = COALESCE(?, phone),
            address = COALESCE(?, address),
            vehicle_type = COALESCE(?, vehicle_type),
            vehicle_number = COALESCE(?, vehicle_number),
            operating_area = COALESCE(?, operating_area),
            school_name = COALESCE(?, school_name),
            school_address = COALESCE(?, school_address)
        WHERE id = ?`,
        [name ?? null, phone ?? null, address ?? null, vehicle_type ?? null, vehicle_number ?? null, operating_area ?? null, school_name ?? null, school_address ?? null, userId],
        function (err) {
            if (err) return res.status(500).json({ error: err.message });
            res.json({ message: 'Profile updated successfully' });
        }
    );
};

module.exports = { getProfile, updateProfile };
