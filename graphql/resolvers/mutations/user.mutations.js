const bcrypt = require("bcryptjs");
const token = require("../../../helpers/token");

module.exports = {
  createUser: async (
    parent,
    { data: { email, name, surname, password, username } },
    { User }
  ) => {
    const controlUser = await User.findOne({ email });
    const controlUsername = await User.findOne({ username });
    if (controlUser) {
      const error = new Error("Üzgünüz; belirttiğin email kayıtlı.");
      error.error = "auth_failure";
      throw error;
    }
    if (controlUsername) {
      const error = new Error("Üzgünüz; belirttiğin kullanıcı adı kayıtlı.");
      error.error = "auth_failure";
      throw error;
    }

    const newUser = await new User({
      email,
      name,
      surname,
      password,
      username
    }).save();

    return { token: token.generate(newUser, "7 days") };
  },
  signIn: async (parent, { data: { email, password } }, { User }) => {
    const controlEmail = await User.findOne({ email });
    if (!controlEmail) {
      const error = new Error("Üzgünüz; belirttiğin email kayıtlı değil.");
      error.error = "auth_failure";
      throw error;
    }

    if (!controlEmail.authenticated) {
      const error = new Error("Üzgünüz; buraya girmeye yetkiniz yok.");
      error.error = "auth_failure";
      throw error;
    }

    const validPassword = await bcrypt.compare(password, controlEmail.password);
    if (!validPassword) {
      const error = new Error(
        "Üzgünüz; bu email ve şifre kombinasyonu geçerli değil."
      );
      error.error = "password_failure";
      throw error;
    }

    return await { token: token.generate(controlEmail, "7 days") };
  }
};
