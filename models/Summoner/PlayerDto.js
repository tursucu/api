const mongoose = require("mongoose");
const Schema = mongoose.Schema;
require('mongoose-long')(mongoose);
const Long = mongoose.Schema.Types.Long;
const Int = require('mongoose-int32');


const PlayerDtoSchema = new Schema(
  {
    region: String,
    gameId: Long,
    seasonId: Int,
    currentPlatformId:String,
    summonerName:String,
    matchHistoryUri:String,
    platformId:String,
    currentAccountId: String,
    profileIcon: String,
    summonerId:String,
    accountId:String,
    participantId:Int
    
  },
  { collection: "PlayerDto" }
);

module.exports = mongoose.model(
  "PlayerDto",
  PlayerDtoSchema
);