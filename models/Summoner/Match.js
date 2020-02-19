const mongoose = require("mongoose");
const Schema = mongoose.Schema;
require('mongoose-long')(mongoose);
const Long = mongoose.Schema.Types.Long;
const Int = require('mongoose-int32');
const MatchSchema = new Schema(
  {
    gameId: Long,
    region: String,
    seasonId: Int,
    queueId: Int,
    version: String,
    mapId: Int,
    gameType: String,
    creation: Long,
    duration: Long
  },
  { collection: "MatchDto" }
);

module.exports = mongoose.model("Match", MatchSchema);
