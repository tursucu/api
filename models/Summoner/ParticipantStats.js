const mongoose = require("mongoose");
const Schema = mongoose.Schema;
require('mongoose-long')(mongoose);
const Long = mongoose.Schema.Types.Long;
const Int = require('mongoose-int32');


const ParticipantStatsDtoSchema = new Schema(
  { 
      skillOrder:[],
      role:String,
      region:String,
      gameId:Long,
      seasonId:Int,
      version:String,
      participantId:Int,
      summonerName:String,
      summonerId:String,
      accountId:String,
      kills:Int,
      creepScore:Int,
      csPer:mongoose.Decimal128,
      deaths:Int,
      assists:Int,
      spells:[],
      champion:{},
      level:Int,
      perks:{},
      items:[],
      perkVar:{},
      kda:mongoose.Decimal128,
      dd:Long,
      dt:Long,
      wardsPlaced:Int,
      wardsKilled:Int,
      visionWard:Int,
      ward:Int,
      teamId:Int,
      gold:Long,
      kp:mongoose.Decimal128,
      csDiff10:Long,
      itemsOrder:[],
      mvp:Int
  },
  { collection: "ParticipantStatsDto" }
);

module.exports = mongoose.model(
  "ParticipantStatsDto",
  ParticipantStatsDtoSchema
);