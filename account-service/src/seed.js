const mongoose = require("mongoose");
const dotenv = require("dotenv");
const Account = require("./models/Account");

dotenv.config();

const seedAccounts = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);

    await Account.deleteMany({});

    await Account.create({
      accountNumber: "ACC001",
      name: "Student One",
      balance: 1000
    });

    console.log("✅ Accounts seeded successfully");
    process.exit();
  } catch (error) {
    console.error("❌ Failed to seed accounts:", error);
    process.exit(1);
  }
};

seedAccounts();