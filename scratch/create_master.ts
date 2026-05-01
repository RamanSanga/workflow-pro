import mongoose from "mongoose";
import { connectDB } from "../src/server/db";
import User from "../src/server/models/User";

async function createMaster() {
  await connectDB();
  const master = await User.create({
    name: "Master Admin",
    email: "master@google.com",
    password: "password123",
    role: "master_admin",
    team: "Executive",
    isActive: true,
  });
  console.log("Master Admin created: " + master.email);
  process.exit(0);
}
createMaster();
