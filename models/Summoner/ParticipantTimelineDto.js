const mongoose = require("mongoose");
const Schema = mongoose.Schema;
require('mongoose-long')(mongoose);
const Long = mongoose.Schema.Types.Long;
const Int = require('mongoose-int32');


const ParticipantTimelineDtoSchema = new Schema(
  {
    region: String,
    gameId: Long,
    seasonId: Int,
    participantId:Int,
    lane: String,
    role: String,
    csDiffPerMinDeltas: Map,
    goldPerMinDeltas: Map,
    xpDiffPerMinDeltas: Map,
    creepsPerMinDeltas:Map,
    xpPerMinDeltas:Map,
    damageTakenDiffPerMinDeltas:Map,
    damageTakenPerMinDeltas:Map
  },
  { collection: "ParticipantTimelineDto" }
);

module.exports = mongoose.model(
  "ParticipantTimelineDto",
  ParticipantTimelineDtoSchema
);