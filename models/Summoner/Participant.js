const mongoose = require("mongoose");
const Schema = mongoose.Schema;
require('mongoose-long')(mongoose);
const Long = mongoose.Schema.Types.Long;
const Int = require('mongoose-int32');


const ParticipantDtoSchema = new Schema(
  {
    region: String,
    gameId: Long,
    seasonId: Int,
    participantId:Int,
    teamId:Int,
    spell2Id:Int,
    spell1Id:Int,
    championId: Int
  },
  { collection: "ParticipantDto" }
);

module.exports = mongoose.model(
  "ParticipantDto",
  ParticipantDtoSchema
);