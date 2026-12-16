import Mongoose from "mongoose";
import Boom from "@hapi/boom";
import bcrypt from "bcryptjs";

const SALT_ROUNDS = 10;

const { Schema } = Mongoose;

const userSchema = new Schema({
    userName:String,
    email: String,
    password: String,
    hasAdminRights: { type: Boolean, default: false },
});

userSchema.statics.findByEmail = function (email) {
    return this.findOne({ email: email });
};

// Passwoerter werden nur als bcrypt-Hash gespeichert.
userSchema.pre("save", async function hashPassword() {
    if (!this.isModified("password")) return;
    this.password = await bcrypt.hash(this.password, SALT_ROUNDS);
});

export async function checkPassword(user, candidatePassword) {
    if (!user || !user.password || typeof candidatePassword !== "string") return false;
    return bcrypt.compare(candidatePassword, user.password);
}

userSchema.methods.comparePassword = async function (candidatePassword) {
    const isMatch = await checkPassword(this, candidatePassword);
    if (!isMatch) {
        throw Boom.unauthorized("Password mismatch");
    }
    return this;
};

export const User = Mongoose.model("User", userSchema);
