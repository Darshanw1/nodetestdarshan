const express = require('express');
const app = express();
const LocalStrategy = require('passport-local');
const passport = require('passport');
const passportLocalMongoose = require('passport-local-mongoose');


const userModel = require('./usermodel');


app.set("view engine", "ejs");
app.use(express.urlencoded({ extended: true }));
app.use(require("express-session")({
    secret: "Rusty is a dog",
    resave: false,
    saveUninitialized: false
}));

app.use(passport.initialize());
app.use(passport.session());

passport.use(new LocalStrategy(usermodel.authenticate()));
passport.serializeUser(usermodel.serializeUser());
passport.deserializeUser(usermodel.deserializeUser());




app.get('/', (req, res) => {
  res.send('Hello World!');
});

app.get('/register', async (req, res) => {
    let createuser = await userModel.create({
    name: "Darshan Wadhe",
    username: "darsh",
    password: "qwerty",
    email: "darshan@example.com",
     })

  res.send(createuser);
});


app.get("/login", function (req, res) {
    res.render("login");
});

app.post("/login", async function (req, res) {
    try {
        const user = await User.findOne({ username: req.body.username });
        if (user) {
            const result = req.body.password === user.password;
            if (result) {
                res.render("secret");
            } else {
                res.status(400).json({ error: "password doesn't match" });
            }
        } else {
            res.status(400).json({ error: "User doesn't exist" });
        }
    } catch (error) {
        res.status(400).json({ error });
    }
});

function isLoggedIn(req, res, next) {
    if (req.isAuthenticated()) return next();
    res.redirect("/login");
}




app.listen(3000);

