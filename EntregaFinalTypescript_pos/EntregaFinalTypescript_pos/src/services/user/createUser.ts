import User from "../../model/user/User";
import bcrypt from "bcryptjs"; 
import crypto from "crypto";

interface CreateUserPayload {
  name: string;
  email: string;
  password: string;
}

const create = async (user: CreateUserPayload): Promise<User> => {
  const hash = await bcrypt.hash(user.password, 10);


  const now = Date.now().toString();
  const token = crypto.createHash("md5").update(now).digest("hex");

  const userCreate = await User.create({
    name: user.name,
    email: user.email,
    password: hash,
    token,
  });

  return userCreate;
};

export default create;