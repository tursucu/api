const mongoose = require("mongoose");
const Schema = mongoose.Schema;
require('mongoose-long')(mongoose);
const Long = mongoose.Schema.Types.Long;
const Int = require('mongoose-int32');


const EventDtoSchema = new Schema(
  {
    region: String,
    seasonId: Int,
    gameId: Long,
    participantId:Int,
    type: String,
    timestamp: Long,
    itemId: Int,
    afterId: Int,
    beforeId: Int,
    skillSlot: Int,
    levelUpType: String
  },
  { collection: "EventDto" }
);

module.exports = mongoose.model(
  "EventDto",
  EventDtoSchema
);