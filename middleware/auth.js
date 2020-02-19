const jwt = require("jsonwebtoken");

// module.exports = (req, res, next) => {
//   const authHeader = req.get("Authorization");
//   const token = authHeader.split(" ")[1];
//   if (token && token !== "null") {
//     try {
//       const activeUser = jwt.verify(token, process.env.SECRET_KEY);
//       req.activeUser = activeUser;
//     } catch {
//       return next();
//     }
//   }

//   next();
// };

module.exports = (req, res, next) => {
  const authHeader = req.get("Authorization");

  if (!authHeader) {
    req.activeUser = false;
    return next();
  }
  const token = authHeader.split(" ")[1];

  let decodedToken;
  try {
    decodedToken = jwt.verify(token, process.env.SECRET_KEY);
  } catch (err) {
    req.activeUser = false;
    return next();
  }

  if (!decodedToken) {
    req.activeUser = false;
    return next();
  }
  req.activeUser = decodedToken;
  next();
};
