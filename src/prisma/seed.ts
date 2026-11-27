
import "dotenv/config";
import bcrypt from "bcryptjs";

import { db } from "./db";

async function main() {
  const email = process.env.ADMIN_EMAIL;
  const password = process.env.ADMIN_PASSWORD;

  if (!email || !password) {
    throw new Error("ADMIN_EMAIL dan ADMIN_PASSWORD wajib diisi");
  }

  const hashedPassword = await bcrypt.hash(password, 12);

  await db.orm.public.User.upsert({
    create: {
      name: "Japanese Learner",
      email,
      password: hashedPassword,
      dailyGoal: 60,
      image: null,
    },

    update: {
      name: "Japanese Learner",
      password: hashedPassword,
    },

    conflictOn: {
      email,
    },
  });

  console.log("Administrator berhasil dibuat.");
}

main()
  .catch((error) => {
    console.error("Seeding failed:", error);
    process.exitCode = 1;
  });
