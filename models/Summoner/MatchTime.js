const mongoose = require("mongoose");
const Schema = mongoose.Schema;
require("mongoose-long")(mongoose);
const Long = mongoose.Schema.Types.Long;
const Int = require("mongoose-int32");

const MatchTimeSchema = new Schema(
  {
    gameId: Long,
    region: String,
    frameInterval: Long,
    frames: []
  },
  { collection: "MatchTime" }
);

module.exports = mongoose.model("MatchTime", MatchTimeSchema);
