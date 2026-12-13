import { config } from "dotenv";
import { connectDB } from "../lib/db.js";
import User from "../models/user.model.js";

config();

const seedUsers = [
  // Female Users
  {
    email: "fatma.benali@gmail.com",
    fullName: "Fatma Ben Ali",
    password: "123456",
    profilePic: "https://randomuser.me/api/portraits/women/31.jpg",
  },
  {
    email: "emna.trabelsi@gmail.com",
    fullName: "Emna Trabelsi",
    password: "123456",
    profilePic: "https://randomuser.me/api/portraits/women/32.jpg",
  },
  {
    email: "syrine.mehri@gmail.com",
    fullName: "SyMehririne ",
    password: "123456",
    profilePic: "https://randomuser.me/api/portraits/women/33.jpg",
  },
  {
    email: "rim.bouazizi@gmail.com",
    fullName: "Rim Bouazizi",
    password: "123456",
    profilePic: "https://randomuser.me/api/portraits/women/34.jpg",
  },
  {
    email: "imen.gharsalli@gmail.com",
    fullName: "Imen Gharsalli",
    password: "123456",
    profilePic: "https://randomuser.me/api/portraits/women/35.jpg",
  },
  {
    email: "marwa.chahed@gmail.com",
    fullName: "Marwa Chahed",
    password: "123456",
    profilePic: "https://randomuser.me/api/portraits/women/36.jpg",
  },
  {
    email: "yasmine.chebbi@gmail.com",
    fullName: "Yasmine Chebbi",
    password: "123456",
    profilePic: "https://randomuser.me/api/portraits/women/37.jpg",
  },
  {
    email: "nouha.brahmi@gmail.com",
    fullName: "Nouha Brahmi",
    password: "123456",
    profilePic: "https://randomuser.me/api/portraits/women/38.jpg",
  },

  // Male Users
  {
    email: "ahmed.benhamed@gmail.com",
    fullName: "Ahmed Ben Hamed",
    password: "123456",
    profilePic: "https://randomuser.me/api/portraits/men/31.jpg",
  },
  {
    email: "yassine.khelifi@gmail.com",
    fullName: "Yassine Khelifi",
    password: "123456",
    profilePic: "https://randomuser.me/api/portraits/men/32.jpg",
  },
  {
    email: "mehdi.abidi@gmail.com",
    fullName: "Mehdi Abidi",
    password: "123456",
    profilePic: "https://randomuser.me/api/portraits/men/33.jpg",
  },
  {
    email: "aymen.jlassi@gmail.com",
    fullName: "Aymen Jlassi",
    password: "123456",
    profilePic: "https://randomuser.me/api/portraits/men/34.jpg",
  },
  {
    email: "taher.guedira@gmail.com",
    fullName: "Taher Guedira",
    password: "123456",
    profilePic: "https://randomuser.me/api/portraits/men/35.jpg",
  },
  {
    email: "mohamed.korbi@gmail.com",
    fullName: "Mohamed Korbi",
    password: "123456",
    profilePic: "https://randomuser.me/api/portraits/men/36.jpg",
  },
  {
    email: "houssem.benothmen@gmail.com",
    fullName: "Houssem Ben Othmen",
    password: "123456",
    profilePic: "https://randomuser.me/api/portraits/men/37.jpg",
  },
];

const seedDatabase = async () => {
  try {
    await connectDB();
    

    await User.insertMany(seedUsers);
    console.log("Database seeded successfully");
  } catch (error) {
    console.error("Error seeding database:", error);
  }
};

// Call the function
seedDatabase();
