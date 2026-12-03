const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');

// Defined the schema for the User model
const userSchema = new mongoose.Schema({
    firstname: { type: String, required: true, trim: true },
    lastname: { type: String, required: true, trim: true },
    email: {
        type: String,
        required: true,
        unique: true,
        lowercase: true,
        trim: true
    },
    password: { type: String, required: true },
    created: {
        type: Date,
        default: Date.now

    },
    updated: {
        type: Date,
        default: Date.now
    }
}, { collection: 'users' });

// Encrypt the password whenever it is created or changed
userSchema.pre('save', async function hashPassword() {
    if (!this.isModified('password')) {
        return;
    }

    const salt = await bcrypt.genSalt(10);
    this.password = await bcrypt.hash(this.password, salt);
});

// Compare a plain-text password against the stored hash
userSchema.methods.comparePassword = function comparePassword(candidatePassword) {
    return bcrypt.compare(candidatePassword, this.password);
};

// Static helper used when updating a user without the pre-save hook
userSchema.statics.hashPassword = function hashPassword(password) {
    return bcrypt.hash(password, 10);
};

userSchema.set('toJSON', {
    virtuals: true,
    versionKey: false,
    transform: (document, returnedObject) => {
        delete returnedObject._id;
        delete returnedObject.__v;
        delete returnedObject.password;
    }
});


const User = mongoose.model('User', userSchema);
module.exports = User;
