const mongoose = require("mongoose");
const Schema = mongoose.Schema;
require('mongoose-long')(mongoose);
const Long = mongoose.Schema.Types.Long;
const Int = require('mongoose-int32');


const TeamStatsDtoSchema = new Schema(
  {
    region: String,
    seasonId: Int,
    gameId: Long,
    firstDragon: Boolean,
    firstInhibitor: Boolean,
    baronKills: Int,
    firstRiftHerald: Boolean,
    firstBaron: Boolean,
    riftHeraldKills: Int,
    firstBlood: Boolean,
    teamId: Int,
    firstTower: Boolean,
    vilemawKills: Int,
    inhibitorKills: Int,
    towerKills: Int,
    dominionVictoryScore: Int,
    win: String,
    dragonKills: Int
  },
  { collection: "TeamStatsDto" }
);

module.exports = mongoose.model(
  "TeamStatsDto",
  TeamStatsDtoSchema
);