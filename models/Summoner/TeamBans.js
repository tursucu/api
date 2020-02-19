const mongoose = require("mongoose");
const Schema = mongoose.Schema;
require('mongoose-long')(mongoose);
const Long = mongoose.Schema.Types.Long;
const Int = require('mongoose-int32');


const TeamBansDtoSchema = new Schema(
  {
    region: String,
    seasonId: Int,
    gameId: Long,
    pickTurn:Int,
    championId:Int
  },
  { collection: "TeamBansDto" }
);

module.exports = mongoose.model(
  "TeamBansDto",
  TeamBansDtoSchema
);