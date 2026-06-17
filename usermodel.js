const mongoose = require('mongoose');
const db = mongoose.connect('mongodb://127.0.0.1:27017/NODETEST');
const Schema = mongoose.Schema;

const passportLocalMongoose = require('passport-local-mongoose');

const userSchema = new Schema({
    name: String,
    username: String,
    password: String,
    email: String,
});

userSchema.plugin("passport-local-mongoose");

module.exports = mongoose.model('user', userSchema);

