const bcrypt = require('bcrypt');
const User = require('./model/Auth'); // make sure this points to your fixed Auth.js
const connectDB = require('./db/db');
require('dotenv').config();

// sample users.
const usersToSeed = [
  {
    webmail: "201524056@nitt.edu",
    email: "john@example.com",
    password: "password123",
    scores: [{ speed: 12, time: 45 }]
  },
  {
    webmail: "201524100@nitt.edu",
    email: "jane@example.com",
    password: "securepass",
    scores: [{ speed: 10, time: 60 }]
  },
  {
    webmail: "201524101@nitt.edu",
    email: "admin@example.com",
    password: "admin@123",
    scores: [{ speed: 0, time: 0 }]
  }
];

async function seedUsers() {
  try {
    await connectDB();
    // console.log(" Starting user seeding...");

    // Delete all existing users before seeding new ones
    await User.deleteMany({});
    console.log("Cleared all existing users.");

    // Seed new users
    for (const user of usersToSeed) {
      // Hash password before saving
      const hashedPassword = await bcrypt.hash(user.password, 10);

      const newUser = new User({
        ...user,
        password: hashedPassword,
      });

      await newUser.save();
      // console.log(`Added: ${user.webmail}`);
    }

    // console.log(" Seeding complete!");
    process.exit(0);
  } catch (err) {
    console.error(" Error during seeding:", err);
    process.exit(1);
  }
}


seedUsers();
