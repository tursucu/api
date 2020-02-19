const jwt = require("jsonwebtoken");
const token = {
  generate: (
    { name, email, surname, username, role, authenticated },
    expiresIn
  ) => {
    return jwt.sign(
      { name, email, surname, username, role, authenticated },
      process.env.SECRET_KEY,
      { expiresIn }
    );
  }
};

module.exports = token;
