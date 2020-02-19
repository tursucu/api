const mongoose = require("mongoose");
const Schema = mongoose.Schema;
require('mongoose-long')(mongoose);
const Long = mongoose.Schema.Types.Long;
const Int = require('mongoose-int32');


const BrainSchema = new Schema(
  {
    brain:{}
  },
  { collection: "Brain" }
);

module.exports = mongoose.model(
  "Brain",
  BrainSchema
);