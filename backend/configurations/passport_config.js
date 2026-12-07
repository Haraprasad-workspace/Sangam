const passport = require("passport");
const LocalStrategy = require("passport-local").Strategy;
const GoogleStrategy = require("passport-google-oauth20").Strategy;
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");
const User = require("../models/userSchema");
require("dotenv").config();
const FRONTEND = process.env.FRONTEND_ORIGIN;

// ---------------- LOCAL STRATEGY ----------------
passport.use(
  new LocalStrategy(
    { usernameField: "email" },
    async (email, password, done) => {
      try {
        const user = await User.findOne({ email });

        if (!user) {
          return done(null, false, { message: "No account registered with this email" });
        }

        if (!user.password) {
          return done(null, false, { message: "Please log in with Google" });
        }

        const isMatch = await bcrypt.compare(password, user.password);
        if (!isMatch) {
          return done(null, false, { message: "Invalid email or password" });
        }

        return done(null, user);
      } catch (err) {
        return done(err);
      }
    }
  )
);

// ---------------- GOOGLE STRATEGY ----------------
passport.use(
  new GoogleStrategy(
    {
      clientID: process.env.GOOGLE_CLIENT_ID,
      clientSecret: process.env.GOOGLE_CLIENT_SECRET,
      callbackURL: `${FRONTEND}/api/auth/google/callback`,
    },
    async (accessToken, refreshToken, profile, done) => {
      try {
        let user = await User.findOne({ providerid: profile.id });
        const email = profile.emails?.[0]?.value;

        // if user not found by Google ID, try to match by email
        if (!user && email) {
          user = await User.findOne({ email });
          if (user) {
            user.providerid = profile.id;
            user.name = user.name || profile.displayName;
            user.avatar = user.avatar || profile.photos?.[0]?.value;
            await user.save();
          }
        }

        // if still no user -> create new one
        if (!user) {
          user = await User.create({
            providerid: profile.id,
            email,
            name: profile.displayName,
            avatar: profile.photos?.[0]?.value,
          });
        }

        return done(null, user);
      } catch (err) {
        return done(err);
      }
    }
  )
);

// passport.use(
//   new GoogleStrategy(
//     {
//       clientID: process.env.GOOGLE_CLIENT_ID,
//       clientSecret: process.env.GOOGLE_CLIENT_SECRET,
//       callbackURL: "https://sangam-beryl.vercel.app/api/auth/google/callback",
//     },
//     async (accessToken, refreshToken, profile, done) => {
//       console.log("\n========== GOOGLE AUTH DEBUG ==========");

//       try {
//         console.log("[1] Google Strategy callback reached");
//         console.log("[2] Google ID:", profile?.id);
//         console.log("[3] Display Name:", profile?.displayName);
//         console.log("[4] Email:", profile?.emails?.[0]?.value);
//         console.log("[5] Photo available:", !!profile?.photos?.[0]?.value);

//         const email = profile.emails?.[0]?.value?.trim().toLowerCase();

//         if (!email) {
//           console.error("[ERROR] Google did not return an email");
//           return done(new Error("Google email not available"));
//         }

//         console.log("[6] Searching user by Google provider ID...");

//         let user = await User.findOne({ providerid: profile.id });

//         console.log("[7] User found by provider ID:", !!user);

//         if (!user) {
//           console.log("[8] Searching user by email...");

//           user = await User.findOne({ email });

//           console.log("[9] User found by email:", !!user);

//           if (user) {
//             console.log("[10] Linking existing account with Google ID");

//             user.providerid = profile.id;
//             user.name = user.name || profile.displayName;
//             user.avatar = user.avatar || profile.photos?.[0]?.value;

//             await user.save();

//             console.log("[11] Existing user updated successfully");
//           }
//         }

//         if (!user) {
//           console.log("[12] Creating new Google user...");

//           user = await User.create({
//             providerid: profile.id,
//             email,
//             name: profile.displayName,
//             avatar: profile.photos?.[0]?.value,
//           });

//           console.log("[13] New Google user created:", user._id);
//         }

//         console.log("[14] Google authentication successful");
//         console.log("=======================================\n");

//         return done(null, user);

//       } catch (err) {
//         console.error("\n========== GOOGLE AUTH ERROR ==========");
//         console.error("Error name:", err.name);
//         console.error("Error message:", err.message);
//         console.error("Error code:", err.code);
//         console.error("Full error:", err);
//         console.error("========================================\n");

//         return done(err);
//       }
//     }
//   )
// );


// ---------------- JWT HELPER ----------------
const generateToken = (user) => {
  return jwt.sign(
    { id: user._id, email: user.email },
    process.env.JWT_SECRET,
    { expiresIn: "7d" }
  );
};

module.exports = { passport, generateToken };
