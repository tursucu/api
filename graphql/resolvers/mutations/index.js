const user = require("./user.mutations");
const summoner = require("./summoner.mutations");
const brain = require("./brain.mutations");

const Mutation = {
  ...summoner,
  ...brain,
  ...user
};

module.exports = Mutation;
