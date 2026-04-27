import bcrypt from "bcryptjs";

const raw = process.argv[2];
if (!raw) {
  console.log("Gunakan: npm run hash:password -- \"PasswordAnda\"");
  process.exit(1);
}

const hash = await bcrypt.hash(raw, 10);
console.log(hash);
