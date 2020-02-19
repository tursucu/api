const mongoose = require("mongoose");
const Schema = mongoose.Schema;
require('mongoose-long')(mongoose);
const Long = mongoose.Schema.Types.Long;
const Int = require('mongoose-int32');


const MatchDataSchema = new Schema(
  {
    gameId: Long,
    region: String,
    seasonId: Int,
    queueId: Int,
    gameVersion: String,
    platformId: String,
    gameMode: String,
    mapId: Int,
    gameType: String,
    gameCreation: Long,
    gameDuration: Long,
    teams:[],
    participants:[],
    participantIdentities:[],
    timeline:{},
    position:{}
  },
  { collection: "MatchData" }
);

module.exports = mongoose.model(
  "MatchData",
  MatchDataSchema
);