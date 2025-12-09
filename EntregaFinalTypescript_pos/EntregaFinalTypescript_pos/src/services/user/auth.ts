import User from "../../model/user/User";
import bcrypt from "bcryptjs"; 

const login = async (email: string, password: string): Promise<User | false> => {
  const user = await User.findOne({ where: { email } });

  if (!user) {
    return false;
  }

  const match = await bcrypt.compare(password, user.password);
  if (!match) {
    return false;
  }

  return user;
};

export default login;