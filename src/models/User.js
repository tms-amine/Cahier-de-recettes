const { Schema, model } = require('mongoose');
const bcrypt = require('bcryptjs');

const userSchema = new Schema(
    {
        nom: { type: String, required: true, trim: true },
        email: { type: String, required: true, unique: true, lowercase: true, trim: true },
        password: { type: String, required: true },
        role: { type: String, enum: ['admin', 'auteur', 'lecteur'], default: 'lecteur' },
    },
    { timestamps: true }
);

// Méthode pour hasher le mot de passe avant de sauvegarder
userSchema.pre('save', async function (next) {
    // Si le mot de passe n'a pas été modifié, on continue
    if (!this.isModified('password')) return next();

    // Hasher le mot de passe
    this.password = await bcrypt.hash(this.password, 10);
    next();
});

// Méthode pour comparer les mots de passe
userSchema.methods.comparePassword = async function (candidatePassword) {
    return await bcrypt.compare(candidatePassword, this.password);
};

module.exports = model('User', userSchema);
