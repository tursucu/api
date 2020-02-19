const { Request } = require("../../../modul/request");
const { Abc } = require("../../../modul/otherFunctions");
const request = new Request();
const path = require("path");
const abce = new Abc();
const brain = require("brain.js");
const dataForge = require("data-forge");
require("data-forge-fs");

const dateFormat = require('dateformat');
 

const delay = require("delay");

module.exports = {
  matchV1: async (
    parent,
    { data: { region, key } },
    { MatchReference, MatchData, MatchTime, Brain }
  ) => {
    const matchUrl = `https://tr1.api.riotgames.com/lol/match/v4/matches/948397253?api_key=${process.env.RIOT_API_KEY}`;
    const timelineUrl = `https://tr1.api.riotgames.com/lol/match/v4/timelines/by-match/948397253?api_key=${process.env.RIOT_API_KEY}`;

    const matchUrlEx = await request.get(matchUrl);
    const timelineUrlEx = await request.get(timelineUrl);

    //Riot verileri Json dosyası olarak parse edilir.
    const timelineUrlParse = timelineUrlEx.data;
    //Riot verileri Json dosyası olarak parse edilir.
    const matchJsonParse = matchUrlEx.data;
    let ggwp = await abce.ace(matchJsonParse, timelineUrlParse);

    const ket = new brain.NeuralNetwork();

    const brains = await Brain.find({});
    const j = JSON.parse(brains[0].brain);
    ket.fromJSON(j)
    let konum = {};
    ggwp.map(function(num, index) {
      const result2 = brain.likely(num, ket);
      konum[Number(index) + 1] = result2;
    });
    console.log(dateFormat(277247, "MM.ss"));
    console.log(konum['1']);

    //const matchGame = await MatchReference.find({
    //   region: region
    // });
    // for (let loopMatch of matchGame) {
    //   const control = await MatchData.findOne({
    //     region: region,
    //     gameId: loopMatch.gameId
    //   });
    //   if (control) {
    //     continue;
    //   } else {
    //     const matchUrl = `https://${region}.api.riotgames.com/lol/match/v4/matches/${loopMatch.gameId}?api_key=${process.env.RIOT_API_KEY}`;
    //     const timelineUrl = `https://${region}.api.riotgames.com/lol/match/v4/timelines/by-match/${loopMatch.gameId}?api_key=${process.env.RIOT_API_KEY}`;

    //     const matchUrlEx = await request.get(matchUrl);
    //     const timelineUrlEx = await request.get(timelineUrl);

    //     //Riot verileri Json dosyası olarak parse edilir.
    //     const timelineUrlParse = timelineUrlEx.data;
    //     //Riot verileri Json dosyası olarak parse edilir.
    //     const matchJsonParse = matchUrlEx.data;
    //     new MatchData({
    //       region: region,
    //       gameId: matchJsonParse.gameId,
    //       seasonId: matchJsonParse.seasonId,
    //       platformId: matchJsonParse.platformId,
    //       gameCreation: matchJsonParse.gameCreation,
    //       gameDuration: matchJsonParse.gameDuration,
    //       queueId: matchJsonParse.queueId,
    //       mapId: matchJsonParse.mapId,
    //       gameVersion: matchJsonParse.gameVersion,
    //       gameMode: matchJsonParse.gameMode,
    //       gameType: matchJsonParse.gameType,
    //       teams:matchJsonParse.teams,
    //       participants:matchJsonParse.participants,
    //       participantIdentities:matchJsonParse.participantIdentities,
    //       timeline:timelineUrlParse
    //     }).save();
    //   }
    // }

    return { status: 1 };
  },
  matchV1: async (
    parent,
    { data: { region, key } },
    {
      MatchReference,
      Match,
      Participant,
      ParticipantStats,
      TeamStats,
      TeamBans,
      Event,
      PlayerDto,
      ParticipantTimelineDto
    }
  ) => {
    const matchGame = await MatchReference.find({
      region: region,
      repoKey:key
    });
    for (let loopMatch of matchGame) {
      const control = await Match.findOne({
        region: region,
        gameId: loopMatch.gameId
      });
      if (control) {
        continue;
      } else {
        const matchUrl = `https://${region}.api.riotgames.com/lol/match/v4/matches/${loopMatch.gameId}?api_key=${process.env.RIOT_API_KEY}`;
        const timelineUrl = `https://${region}.api.riotgames.com/lol/match/v4/timelines/by-match/${loopMatch.gameId}?api_key=${process.env.RIOT_API_KEY}`;

        const matchUrlEx = await request.get(matchUrl);
        const timelineUrlEx = await request.get(timelineUrl);

        //Riot verileri Json dosyası olarak parse edilir.
        const timelineUrlParse = timelineUrlEx.data;
        //Riot verileri Json dosyası olarak parse edilir.
        const matchJsonParse = matchUrlEx.data;

        const ggwp = abc.ace(region,loopMatch.gameId)
        console.log(ggwp)

        if (matchUrlEx.status !== 200 || timelineUrlEx.status !== 200) {
          continue;
        } else {

            const version = matchJsonParse.gameVersion.split(".")
            const versionConcat = version[0].concat(version[1])
            let gameType = ""
            if(matchJsonParse.queueId === 420){
                gameType= "RANKED_SOLO_DUO"
            }
            // Match Dto
            const match = {
              region: region,
              gameId: matchJsonParse.gameId,
              seasonId: matchJsonParse.seasonId,
              creation: matchJsonParse.gameCreation,
              duration: matchJsonParse.gameDuration,
              queueId: matchJsonParse.queueId,
              mapId: matchJsonParse.mapId,
              version: versionConcat,
              gameType: gameType
            }
            
            new Match(match).save();

            let blueTeam ={}
            let redTeam = {}
            for (let participants of matchJsonParse.participants) {

                
                new ParticipantTimelineDto({
                gameId: matchJsonParse.gameId,
                region: region,
                seasonId: matchJsonParse.seasonId,
                participantId: participants.timeline.participantId,
                lane: participants.timeline.lane,
                role: role,
                csDiffPerMinDeltas: participants.timeline.csDiffPerMinDeltas,
                goldPerMinDeltas: participants.timeline.goldPerMinDeltas,
                xpDiffPerMinDeltas: participants.timeline.xpDiffPerMinDeltas,
                creepsPerMinDeltas: participants.timeline.creepsPerMinDeltas,
                xpPerMinDeltas: participants.timeline.xpPerMinDeltas,
                damageTakenDiffPerMinDeltas:
                    participants.timeline.damageTakenDiffPerMinDeltas,
                damageTakenPerMinDeltas:
                    participants.timeline.damageTakenPerMinDeltas
                }).save();
                new Participant({
                gameId: matchJsonParse.gameId,
                region: region,
                seasonId: matchJsonParse.seasonId,
                championId: participants.championId,
                participantId: participants.participantId,
                teamId: participants.teamId,
                spell2Id: participants.spell2Id,
                spell1Id: participants.spell1Id
                }).save();
                new ParticipantStats({
                region: region,
                seasonId: matchJsonParse.seasonId,
                gameId: matchJsonParse.gameId,
                participantId: participants.stats.participantId,
                firstBloodAssist: participants.stats.firstBloodAssist,
                visionScore: participants.stats.visionScore,
                magicDamageDealtToChampions:
                    participants.stats.magicDamageDealtToChampions,
                damageDealtToObjectives:
                    participants.stats.damageDealtToObjectives,
                totalTimeCrowdControlDealt:
                    participants.stats.totalTimeCrowdControlDealt,
                longestTimeSpentLiving: participants.stats.longestTimeSpentLiving,
                perk1Var1: participants.stats.perk1Var1,
                perk1Var3: participants.stats.perk1Var3,
                perk1Var2: participants.stats.perk1Var2,
                tripleKills: participants.stats.tripleKills,
                perk3Var3: participants.stats.perk3Var3,
                nodeNeutralizeAssist: participants.stats.nodeNeutralizeAssist,
                perk3Var2: participants.stats.perk3Var2,
                playerScore9: participants.stats.playerScore9,
                playerScore8: participants.stats.playerScore8,
                kills: participants.stats.kills,
                playerScore1: participants.stats.playerScore1,
                playerScore0: participants.stats.playerScore0,
                playerScore3: participants.stats.playerScore3,
                playerScore2: participants.stats.playerScore2,
                playerScore5: participants.stats.playerScore5,
                playerScore4: participants.stats.playerScore4,
                playerScore7: participants.stats.playerScore7,
                playerScore6: participants.stats.playerScore6,
                perk5Var1: participants.stats.perk5Var1,
                perk5Var3: participants.stats.perk5Var3,
                perk5Var2: participants.stats.perk5Var2,
                totalScoreRank: participants.stats.totalScoreRank,
                neutralMinionsKilled: participants.stats.neutralMinionsKilled,
                damageDealtToTurrets: participants.stats.damageDealtToTurrets,
                physicalDamageDealtToChampions:
                    participants.stats.physicalDamageDealtToChampions,
                nodeCapture: participants.stats.nodeCapture,
                largestMultiKill: participants.stats.largestMultiKill,
                perk2Var2: participants.stats.perk2Var2,
                perk2Var3: participants.stats.perk2Var3,
                totalUnitsHealed: participants.stats.totalUnitsHealed,
                perk2Var1: participants.stats.perk2Var1,
                perk4Var1: participants.stats.perk4Var1,
                perk4Var2: participants.stats.perk4Var2,
                perk4Var3: participants.stats.perk4Var3,
                wardsKilled: participants.stats.wardsKilled,
                largestCriticalStrike: participants.stats.largestCriticalStrike,
                largestKillingSpree: participants.stats.largestKillingSpree,
                quadraKills: participants.stats.quadraKills,
                teamObjective: participants.stats.teamObjective,
                magicDamageDealt: participants.stats.magicDamageDealt,
                item2: participants.stats.item2,
                item3: participants.stats.item3,
                item0: participants.stats.item0,
                neutralMinionsKilledTeamJungle:
                    participants.stats.neutralMinionsKilledTeamJungle,
                item6: participants.stats.item6,
                item4: participants.stats.item4,
                item5: participants.stats.item5,
                perk1: participants.stats.perk1,
                perk0: participants.stats.perk0,
                perk3: participants.stats.perk3,
                perk2: participants.stats.perk2,
                perk5: participants.stats.perk5,
                perk4: participants.stats.perk4,
                perk3Var1: participants.stats.perk3Var1,
                damageSelfMitigated: participants.stats.damageSelfMitigated,
                magicalDamageTaken: participants.stats.magicalDamageTaken,
                firstInhibitorKill: participants.stats.firstInhibitorKill,
                trueDamageTaken: participants.stats.trueDamageTaken,
                nodeNeutralize: participants.stats.nodeNeutralize,
                assists: participants.stats.assists,
                combatPlayerScore: participants.stats.combatPlayerScore,
                perkPrimaryStyle: participants.stats.perkPrimaryStyle,
                goldSpent: participants.stats.goldSpent,
                trueDamageDealt: participants.stats.trueDamageDealt,
                totalDamageTaken: participants.stats.totalDamageTaken,
                physicalDamageDealt: participants.stats.physicalDamageDealt,
                sightWardsBoughtInGame: participants.stats.sightWardsBoughtInGame,
                totalDamageDealtToChampions:
                    participants.stats.totalDamageDealtToChampions,
                physicalDamageTaken: participants.stats.physicalDamageTaken,
                totalPlayerScore: participants.stats.totalPlayerScore,
                win: participants.stats.win,
                objectivePlayerScore: participants.stats.objectivePlayerScore,
                totalDamageDealt: participants.stats.totalDamageDealt,
                item1: participants.stats.item1,
                neutralMinionsKilledEnemyJungle:
                    participants.stats.neutralMinionsKilledEnemyJungle,
                deaths: participants.stats.deaths,
                wardsPlaced: participants.stats.wardsPlaced,
                perkSubStyle: participants.stats.perkSubStyle,
                turretKills: participants.stats.turretKills,
                firstBloodKill: participants.stats.firstBloodKill,
                trueDamageDealtToChampions:
                    participants.stats.trueDamageDealtToChampions,
                goldEarned: participants.stats.goldEarned,
                killingSprees: participants.stats.killingSprees,
                unrealKills: participants.stats.unrealKills,
                altarsCaptured: participants.stats.altarsCaptured,
                firstTowerAssist: participants.stats.firstTowerAssist,
                firstTowerKill: participants.stats.firstTowerKill,
                champLevel: participants.stats.champLevel,
                doubleKills: participants.stats.doubleKills,
                nodeCaptureAssist: participants.stats.nodeCaptureAssist,
                inhibitorKills: participants.stats.inhibitorKills,
                firstInhibitorAssist: participants.stats.firstInhibitorAssist,
                perk0Var1: participants.stats.perk0Var1,
                perk0Var2: participants.stats.perk0Var2,
                perk0Var3: participants.stats.perk0Var3,
                visionWardsBoughtInGame:
                    participants.stats.visionWardsBoughtInGame,
                altarsNeutralized: participants.stats.altarsNeutralized,
                pentaKills: participants.stats.pentaKills,
                totalHeal: participants.stats.totalHeal,
                totalMinionsKilled: participants.stats.totalMinionsKilled,
                timeCCingOthers: participants.stats.timeCCingOthers
                }).save();
            }
            for (let frames of timelineUrlParse.frames) {
                for (let events of frames.events) {
                if (
                    events.type === "ITEM_PURCHASED" ||
                    events.type === "SKILL_LEVEL_UP" ||
                    events.type === "ITEM_DESTROYED" ||
                    events.type === "ITEM_SOLD" ||
                    events.type === "ITEM_UNDO"
                ) {
                    if (
                    events.type === "ITEM_PURCHASED" ||
                    events.type === "ITEM_SOLD" ||
                    events.type === "ITEM_DESTROYED"
                    ) {
                    await new Event({
                        region: region,
                        seasonId: matchJsonParse.seasonId,
                        gameId: matchJsonParse.gameId,
                        type: events.type,
                        timestamp: events.timestamp,
                        participantId: events.participantId,
                        itemId: events.itemId
                    }).save();
                    } else if (events.type === "ITEM_UNDO") {
                    await new Event({
                        region: region,
                        seasonId: matchJsonParse.seasonId,
                        gameId: matchJsonParse.gameId,
                        type: events.type,
                        timestamp: events.timestamp,
                        participantId: events.participantId,
                        afterId: events.afterId,
                        beforeId: events.beforeId
                    }).save();
                    } else if (events.type === "SKILL_LEVEL_UP") {
                    await new Event({
                        region: region,
                        seasonId: matchJsonParse.seasonId,
                        gameId: matchJsonParse.gameId,
                        type: events.type,
                        timestamp: events.timestamp,
                        participantId: events.participantId,
                        skillSlot: events.skillSlot,
                        levelUpType: events.levelUpType
                    }).save();
                    }
                }
                }
            }

            for (let participantIdentities of matchJsonParse.participantIdentities) {
                new PlayerDto({
                region: region,
                seasonId: matchJsonParse.seasonId,
                gameId: matchJsonParse.gameId,
                currentPlatformId: participantIdentities.player.currentPlatformId,
                summonerName: participantIdentities.player.summonerName,
                matchHistoryUri: participantIdentities.player.matchHistoryUri,
                platformId: participantIdentities.player.platformId,
                currentAccountId: participantIdentities.player.currentAccountId,
                profileIcon: participantIdentities.player.profileIcon,
                summonerId: participantIdentities.player.summonerId,
                accountId: participantIdentities.player.accountId,
                participantId: participantIdentities.participantId
                }).save();
            }

            for (let teams of matchJsonParse.teams) {
                await new TeamStats({
                region: region,
                seasonId: matchJsonParse.seasonId,
                gameId: matchJsonParse.gameId,
                firstDragon: teams.firstDragon,
                firstInhibitor: teams.firstInhibitor,
                baronKills: teams.baronKills,
                firstRiftHerald: teams.firstRiftHerald,
                firstBaron: teams.firstBaron,
                riftHeraldKills: teams.riftHeraldKills,
                firstBlood: teams.firstBlood,
                teamId: teams.teamId,
                firstTower: teams.firstTower,
                vilemawKills: teams.vilemawKills,
                inhibitorKills: teams.inhibitorKills,
                towerKills: teams.towerKills,
                dominionVictoryScore: teams.dominionVictoryScore,
                win: teams.win,
                dragonKills: teams.dragonKills
                }).save();
                for (let bans of teams.bans) {
                await new TeamBans({
                    region: region,
                    seasonId: matchJsonParse.seasonId,
                    gameId: matchJsonParse.gameId,
                    pickTurn: bans.pickTurn,
                    championId: bans.championId
                }).save();
                }
            }
        }

        //Rate limit koruma
        const limit = matchUrlEx.header.substring(
          0,
          matchUrlEx.header.indexOf(":")
        );
        //Rate limit bekletme
        if (limit === "480") {
          console.log("delay", limit);
          await delay(3000);
        }
      }
    }

    return { status: 1 };
  },
  // matchV1: async (
  //   parent,
  //   { data: { region, key } },
  //   {
  //     MatchReference,
  //     Match,
  //     Participant,
  //     ParticipantStats,
  //     TeamStats,
  //     TeamBans,
  //     Event
  //   }
  // ) => {
  //   const matchGame = await MatchReference.find({
  //     region: region,
  //     repoKey: key
  //   });

  //   for (let loopMatch of matchGame) {
  //     const control = await Match.findOne({
  //       region: region,
  //       gameId: loopMatch.gameId
  //     });
  //     if (control) {
  //       continue;
  //     } else {
  //       const matchUrl = `https://${region}.api.riotgames.com/lol/match/v4/matches/${loopMatch.gameId}?api_key=${process.env.RIOT_API_KEY}`;
  //       const timelineUrl = `https://${region}.api.riotgames.com/lol/match/v4/timelines/by-match/${loopMatch.gameId}?api_key=${process.env.RIOT_API_KEY}`;

  //       const matchUrlEx = await request.get(matchUrl);
  //       const timelineUrlEx = await request.get(timelineUrl);

  //       //Riot verileri Json dosyası olarak parse edilir.
  //       const timelineUrlParse = timelineUrlEx.data;
  //       //Riot verileri Json dosyası olarak parse edilir.
  //       const matchJsonParse = matchUrlEx.data;

  //       if (matchUrlEx.status !== 200 || timelineUrlEx.status !== 200) {
  //         continue;
  //       } else {
  //         new Match({
  //           region: region,
  //           gameId: matchJsonParse.gameId,
  //           platformId: matchJsonParse.platformId,
  //           gameCreation: matchJsonParse.gameCreation,
  //           gameDuration: matchJsonParse.gameDuration,
  //           queueId: matchJsonParse.queueId,
  //           mapId: matchJsonParse.mapId,
  //           seasonId: matchJsonParse.seasonId,
  //           gameVersion: matchJsonParse.gameVersion,
  //           gameMode: matchJsonParse.gameMode,
  //           gameType: matchJsonParse.gameType
  //         }).save();
  //         for (let participantIdentities of matchJsonParse.participantIdentities) {
  //           for (let participants of matchJsonParse.participants) {
  //             if (
  //               participants.participantId ===
  //               participantIdentities.participantId
  //             ) {
  //               if (participants.timeline.role === "DUO_SUPPORT") {
  //                 var role = "SUPPORT";
  //               } else if (participants.timeline.role === "DUO_CARRY") {
  //                 var role = "ADC";
  //               } else if (participants.timeline.lane === "MIDDLE") {
  //                 var role = "MID";
  //               } else if (participants.timeline.lane === "JUNGLE") {
  //                 var role = "JUNGLE";
  //               } else if (participants.timeline.lane === "TOP") {
  //                 var role = "TOP";
  //               } else if (participants.timeline.lane === "BOTTOM") {
  //                 var role = "ADC";
  //               } else {
  //                 var role = "";
  //               }
  //               new Participant({
  //                 gameVersion: matchJsonParse.gameVersion,
  //                 region: region,
  //                 seasonId: matchJsonParse.seasonId,
  //                 gameId: matchJsonParse.gameId,
  //                 championId: participants.championId,
  //                 summonerId: participantIdentities.player.summonerId,
  //                 summonerName: participantIdentities.player.summonerName,
  //                 participantId: participants.participantId,
  //                 teamId: participants.teamId,
  //                 spell2Id: participants.spell2Id,
  //                 spell1Id: participants.spell1Id,
  //                 role: role
  //               }).save();
  //               new ParticipantStats({
  //                 region: region,
  //                 gameCreation: matchJsonParse.gameCreation,
  //                 gameDuration: matchJsonParse.gameDuration,
  //                 seasonId: matchJsonParse.seasonId,
  //                 gameId: matchJsonParse.gameId,
  //                 championId: participants.championId,
  //                 summonerId: participantIdentities.player.summonerId,
  //                 participantId: participants.stats.participantId,
  //                 gameVersion: matchJsonParse.gameVersion,
  //                 firstBloodAssist: participants.stats.firstBloodAssist,
  //                 visionScore: participants.stats.visionScore,
  //                 magicDamageDealtToChampions:
  //                   participants.stats.magicDamageDealtToChampions,
  //                 damageDealtToObjectives:
  //                   participants.stats.damageDealtToObjectives,
  //                 totalTimeCrowdControlDealt:
  //                   participants.stats.totalTimeCrowdControlDealt,
  //                 longestTimeSpentLiving:
  //                   participants.stats.longestTimeSpentLiving,
  //                 perk1Var1: participants.stats.perk1Var1,
  //                 perk1Var3: participants.stats.perk1Var3,
  //                 perk1Var2: participants.stats.perk1Var2,
  //                 tripleKills: participants.stats.tripleKills,
  //                 perk3Var3: participants.stats.perk3Var3,
  //                 nodeNeutralizeAssist: participants.stats.nodeNeutralizeAssist,
  //                 perk3Var2: participants.stats.perk3Var2,
  //                 playerScore9: participants.stats.playerScore9,
  //                 playerScore8: participants.stats.playerScore8,
  //                 kills: participants.stats.kills,
  //                 playerScore1: participants.stats.playerScore1,
  //                 playerScore0: participants.stats.playerScore0,
  //                 playerScore3: participants.stats.playerScore3,
  //                 playerScore2: participants.stats.playerScore2,
  //                 playerScore5: participants.stats.playerScore5,
  //                 playerScore4: participants.stats.playerScore4,
  //                 playerScore7: participants.stats.playerScore7,
  //                 playerScore6: participants.stats.playerScore6,
  //                 perk5Var1: participants.stats.perk5Var1,
  //                 perk5Var3: participants.stats.perk5Var3,
  //                 perk5Var2: participants.stats.perk5Var2,
  //                 totalScoreRank: participants.stats.totalScoreRank,
  //                 neutralMinionsKilled: participants.stats.neutralMinionsKilled,
  //                 damageDealtToTurrets: participants.stats.damageDealtToTurrets,
  //                 physicalDamageDealtToChampions:
  //                   participants.stats.physicalDamageDealtToChampions,
  //                 nodeCapture: participants.stats.nodeCapture,
  //                 largestMultiKill: participants.stats.largestMultiKill,
  //                 perk2Var2: participants.stats.perk2Var2,
  //                 perk2Var3: participants.stats.perk2Var3,
  //                 totalUnitsHealed: participants.stats.totalUnitsHealed,
  //                 perk2Var1: participants.stats.perk2Var1,
  //                 perk4Var1: participants.stats.perk4Var1,
  //                 perk4Var2: participants.stats.perk4Var2,
  //                 perk4Var3: participants.stats.perk4Var3,
  //                 wardsKilled: participants.stats.wardsKilled,
  //                 largestCriticalStrike:
  //                   participants.stats.largestCriticalStrike,
  //                 largestKillingSpree: participants.stats.largestKillingSpree,
  //                 quadraKills: participants.stats.quadraKills,
  //                 teamObjective: participants.stats.teamObjective,
  //                 magicDamageDealt: participants.stats.magicDamageDealt,
  //                 item2: participants.stats.item2,
  //                 item3: participants.stats.item3,
  //                 item0: participants.stats.item0,
  //                 neutralMinionsKilledTeamJungle:
  //                   participants.stats.neutralMinionsKilledTeamJungle,
  //                 item6: participants.stats.item6,
  //                 item4: participants.stats.item4,
  //                 item5: participants.stats.item5,
  //                 perk1: participants.stats.perk1,
  //                 perk0: participants.stats.perk0,
  //                 perk3: participants.stats.perk3,
  //                 perk2: participants.stats.perk2,
  //                 perk5: participants.stats.perk5,
  //                 perk4: participants.stats.perk4,
  //                 perk3Var1: participants.stats.perk3Var1,
  //                 damageSelfMitigated: participants.stats.damageSelfMitigated,
  //                 magicalDamageTaken: participants.stats.magicalDamageTaken,
  //                 firstInhibitorKill: participants.stats.firstInhibitorKill,
  //                 trueDamageTaken: participants.stats.trueDamageTaken,
  //                 nodeNeutralize: participants.stats.nodeNeutralize,
  //                 assists: participants.stats.assists,
  //                 combatPlayerScore: participants.stats.combatPlayerScore,
  //                 perkPrimaryStyle: participants.stats.perkPrimaryStyle,
  //                 goldSpent: participants.stats.goldSpent,
  //                 trueDamageDealt: participants.stats.trueDamageDealt,
  //                 totalDamageTaken: participants.stats.totalDamageTaken,
  //                 physicalDamageDealt: participants.stats.physicalDamageDealt,
  //                 sightWardsBoughtInGame:
  //                   participants.stats.sightWardsBoughtInGame,
  //                 totalDamageDealtToChampions:
  //                   participants.stats.totalDamageDealtToChampions,
  //                 physicalDamageTaken: participants.stats.physicalDamageTaken,
  //                 totalPlayerScore: participants.stats.totalPlayerScore,
  //                 win: participants.stats.win,
  //                 objectivePlayerScore: participants.stats.objectivePlayerScore,
  //                 totalDamageDealt: participants.stats.totalDamageDealt,
  //                 item1: participants.stats.item1,
  //                 neutralMinionsKilledEnemyJungle:
  //                   participants.stats.neutralMinionsKilledEnemyJungle,
  //                 deaths: participants.stats.deaths,
  //                 wardsPlaced: participants.stats.wardsPlaced,
  //                 perkSubStyle: participants.stats.perkSubStyle,
  //                 turretKills: participants.stats.turretKills,
  //                 firstBloodKill: participants.stats.firstBloodKill,
  //                 trueDamageDealtToChampions:
  //                   participants.stats.trueDamageDealtToChampions,
  //                 goldEarned: participants.stats.goldEarned,
  //                 killingSprees: participants.stats.killingSprees,
  //                 unrealKills: participants.stats.unrealKills,
  //                 altarsCaptured: participants.stats.altarsCaptured,
  //                 firstTowerAssist: participants.stats.firstTowerAssist,
  //                 firstTowerKill: participants.stats.firstTowerKill,
  //                 champLevel: participants.stats.champLevel,
  //                 doubleKills: participants.stats.doubleKills,
  //                 nodeCaptureAssist: participants.stats.nodeCaptureAssist,
  //                 inhibitorKills: participants.stats.inhibitorKills,
  //                 firstInhibitorAssist: participants.stats.firstInhibitorAssist,
  //                 perk0Var1: participants.stats.perk0Var1,
  //                 perk0Var2: participants.stats.perk0Var2,
  //                 perk0Var3: participants.stats.perk0Var3,
  //                 visionWardsBoughtInGame:
  //                   participants.stats.visionWardsBoughtInGame,
  //                 altarsNeutralized: participants.stats.altarsNeutralized,
  //                 pentaKills: participants.stats.pentaKills,
  //                 totalHeal: participants.stats.totalHeal,
  //                 totalMinionsKilled: participants.stats.totalMinionsKilled,
  //                 timeCCingOthers: participants.stats.timeCCingOthers
  //               }).save();
  //               for (let frames of timelineUrlParse.frames) {
  //                 for (let events of frames.events) {
  //                   if (
  //                     events.type === "ITEM_PURCHASED" ||
  //                     events.type === "SKILL_LEVEL_UP" ||
  //                     events.type === "ITEM_DESTROYED" ||
  //                     events.type === "ITEM_SOLD" ||
  //                     events.type === "ITEM_UNDO"
  //                   ) {
  //                     if (participants.participantId === events.participantId) {
  //                       if (
  //                         events.type === "ITEM_PURCHASED" ||
  //                         events.type === "ITEM_SOLD" ||
  //                         events.type === "ITEM_DESTROYED"
  //                       ) {
  //                          new Event({
  //                           summonerId: participantIdentities.player.summonerId,
  //                           gameVersion: matchJsonParse.gameVersion,
  //                           region: region,
  //                           seasonId: matchJsonParse.seasonId,
  //                           gameId: matchJsonParse.gameId,
  //                           type: events.type,
  //                           timestamp: events.timestamp,
  //                           participantId: events.participantId,
  //                           itemId: events.itemId
  //                         }).save();
  //                       } else if (events.type === "ITEM_UNDO") {
  //                          new Event({
  //                           summonerId: participantIdentities.player.summonerId,
  //                           gameVersion: matchJsonParse.gameVersion,
  //                           region: region,
  //                           seasonId: matchJsonParse.seasonId,
  //                           gameId: matchJsonParse.gameId,
  //                           type: events.type,
  //                           timestamp: events.timestamp,
  //                           participantId: events.participantId,
  //                           afterId: events.afterId,
  //                           beforeId: events.beforeId
  //                         }).save();
  //                       } else if (events.type === "SKILL_LEVEL_UP") {
  //                          new Event({
  //                           summonerId: participantIdentities.player.summonerId,
  //                           gameVersion: matchJsonParse.gameVersion,
  //                           region: region,
  //                           seasonId: matchJsonParse.seasonId,
  //                           gameId: matchJsonParse.gameId,
  //                           type: events.type,
  //                           timestamp: events.timestamp,
  //                           participantId: events.participantId,
  //                           skillSlot: events.skillSlot,
  //                           levelUpType: events.levelUpType
  //                         }).save();
  //                       }
  //                     }
  //                   }
  //                 }
  //               }
  //             }
  //           }
  //         }
  //         for (let teams of matchJsonParse.teams) {
  //            new TeamStats({
  //             region: region,
  //             seasonId: matchJsonParse.seasonId,
  //             gameId: matchJsonParse.gameId,
  //             gameVersion: matchJsonParse.gameVersion,
  //             firstDragon: teams.firstDragon,
  //             firstInhibitor: teams.firstInhibitor,
  //             baronKills: teams.baronKills,
  //             firstRiftHerald: teams.firstRiftHerald,
  //             firstBaron: teams.firstBaron,
  //             riftHeraldKills: teams.riftHeraldKills,
  //             firstBlood: teams.firstBlood,
  //             teamId: teams.teamId,
  //             firstTower: teams.firstTower,
  //             vilemawKills: teams.vilemawKills,
  //             inhibitorKills: teams.inhibitorKills,
  //             towerKills: teams.towerKills,
  //             dominionVictoryScore: teams.dominionVictoryScore,
  //             win: teams.win,
  //             dragonKills: teams.dragonKills
  //           }).save();
  //           for (let bans of teams.bans) {
  //              new TeamBans({
  //               region: region,
  //               seasonId: matchJsonParse.seasonId,
  //               gameId: matchJsonParse.gameId,
  //               gameVersion: matchJsonParse.gameVersion,
  //               pickTurn: bans.pickTurn,
  //               championId: bans.championId
  //             }).save();
  //           }
  //         }

  //         //await delay();
  //       }

  //       //Rate limit koruma
  //       const limit = matchUrlEx.header.substring(
  //         0,
  //         matchUrlEx.header.indexOf(":")
  //       );
  //       //Rate limit bekletme
  //       if (limit === "480") {
  //         console.log("delay", limit);
  //         await delay(3000);
  //       }
  //     }
  //   }

  //   return { status: 1 };
  // },
  rankV1: async (
    parent,
    { data: { region } },
    { ParticipantStats, MatchReference, Summoner }
  ) => {
    // const agg = await ParticipantStats.aggregate([
    //   {
    //     $group: {
    //       _id: { gameId: "$gameId", region: "$region" },
    //       team100Kills: {
    //         $sum: {
    //           $cond: {
    //             if: {
    //               $or: [
    //                 { $eq: ["$participantId", 1] },
    //                 { $eq: ["$participantId", 2] },
    //                 { $eq: ["$participantId", 3] },
    //                 { $eq: ["$participantId", 4] },
    //                 { $eq: ["$participantId", 5] }
    //               ]
    //             },
    //             then: "$kills",
    //             else: 0
    //           }
    //         }
    //       },
    //       team200Kills: {
    //         $sum: {
    //           $cond: {
    //             if: {
    //               $or: [
    //                 { $eq: ["$participantId", 6] },
    //                 { $eq: ["$participantId", 7] },
    //                 { $eq: ["$participantId", 8] },
    //                 { $eq: ["$participantId", 9] },
    //                 { $eq: ["$participantId", 10] }
    //               ]
    //             },
    //             then: "$kills",
    //             else: 0
    //           }
    //         }
    //       }
    //     }
    //   },
    //   { $project: { _id: 1, team100Kills: 1 } }
    // ]);

    const data = await MatchReference.aggregate([
      {
        $lookup: {
          from: "ParticipantStatsDto",
          let: { gameId: "$gameId" },
          pipeline: [
            {
              $match: {
                $expr: {
                  $and: [{ $eq: ["$gameId", "$$gameId"] }]
                }
              }
            },
            {
              $group: {
                _id: { gameId: "$gameId", region: "$region" },
                team100Kills: {
                  $sum: {
                    $cond: {
                      if: {
                        $or: [
                          { $eq: ["$participantId", 1] },
                          { $eq: ["$participantId", 2] },
                          { $eq: ["$participantId", 3] },
                          { $eq: ["$participantId", 4] },
                          { $eq: ["$participantId", 5] }
                        ]
                      },
                      then: "$kills",
                      else: 0
                    }
                  }
                },
                team200Kills: {
                  $sum: {
                    $cond: {
                      if: {
                        $or: [
                          { $eq: ["$participantId", 6] },
                          { $eq: ["$participantId", 7] },
                          { $eq: ["$participantId", 8] },
                          { $eq: ["$participantId", 9] },
                          { $eq: ["$participantId", 10] }
                        ]
                      },
                      then: "$kills",
                      else: 0
                    }
                  }
                }
              }
            },
            {
              $project: {
                team100Kills: 1,
                team200Kills: 1
              }
            }
          ],
          as: "shopDescr"
        }
      },
      {
        $replaceRoot: {
          newRoot: {
            $mergeObjects: [{ $arrayElemAt: ["$shopDescr", 0] }, "$$ROOT"]
          }
        }
      },
      { $project: { shopDescr: 0, _id: 0, __v: 0 } },
      {
        $lookup: {
          from: "PlayerDto",
          let: { gameId: "$gameId", accountId: "$accountId" },
          pipeline: [
            {
              $match: {
                $expr: {
                  $and: [
                    { $eq: ["$accountId", "$$accountId"] },
                    { $eq: ["$gameId", "$$gameId"] }
                  ]
                }
              }
            },
            {
              $project: {
                participantId: 1,
                summonerId: 1
              }
            }
          ],
          as: "shopDescr"
        }
      },
      {
        $replaceRoot: {
          newRoot: {
            $mergeObjects: [{ $arrayElemAt: ["$shopDescr", 0] }, "$$ROOT"]
          }
        }
      },
      { $project: { shopDescr: 0, platformId: 0, repoKey: 0, __v: 0 } },
      {
        $lookup: {
          from: "ParticipantStatsDto",
          let: { gameId: "$gameId", participantId: "$participantId" },
          pipeline: [
            {
              $match: {
                $expr: {
                  $and: [
                    { $eq: ["$participantId", "$$participantId"] },
                    { $eq: ["$gameId", "$$gameId"] }
                  ]
                }
              }
            },
            {
              $project: {
                visionScore: 1,
                firstBloodAssist: 1,
                magicDamageDealtToChampions: 1,
                damageDealtToObjectives: 1,
                totalTimeCrowdControlDealt: 1,
                longestTimeSpentLiving: 1,
                tripleKills: 1,
                kills: 1,
                neutralMinionsKilled: 1,
                damageDealtToTurrets: 1,
                physicalDamageDealtToChampions: 1,
                largestMultiKill: 1,
                totalUnitsHealed: 1,
                wardsKilled: 1,
                largestCriticalStrike: 1,
                largestKillingSpree: 1,
                quadraKills: 1,
                magicDamageDealt: 1,
                neutralMinionsKilledTeamJungle: 1,
                damageSelfMitigated: 1,
                magicalDamageTaken: 1,
                firstInhibitorKill: 1,
                trueDamageTaken: 1,
                assists: 1,
                goldSpent: 1,
                trueDamageDealt: 1,
                totalDamageTaken: 1,
                physicalDamageDealt: 1,
                sightWardsBoughtInGame: 1,
                totalDamageDealtToChampions: 1,
                physicalDamageTaken: 1,
                win: 1,
                totalDamageDealt: 1,
                neutralMinionsKilledEnemyJungle: 1,
                deaths: 1,
                wardsPlaced: 1,
                turretKills: 1,
                firstBloodKill: 1,
                trueDamageDealtToChampions: 1,
                goldEarned: 1,
                killingSprees: 1,
                unrealKills: 1,
                firstTowerAssist: 1,
                firstTowerKill: 1,
                champLevel: 1,
                doubleKills: 1,
                inhibitorKills: 1,
                firstInhibitorAssist: 1,
                visionWardsBoughtInGame: 1,
                pentaKills: 1,
                totalHeal: 1,
                totalMinionsKilled: 1,
                timeCCingOthers: 1
              }
            }
          ],
          as: "shopDescr"
        }
      },
      {
        $replaceRoot: {
          newRoot: {
            $mergeObjects: [{ $arrayElemAt: ["$shopDescr", 0] }, "$$ROOT"]
          }
        }
      },
      { $project: { shopDescr: 0, season: 0 } },
      {
        $group: {
          _id: { champion: "$champion", summonerId: "$summonerId" },
          count: { $sum: 1 },
          kda: {
            $avg: {
              $divide: [
                { $sum: ["$kills", "$assists"] },
                {
                  $cond: {
                    if: { $eq: ["$deaths", 0] },
                    then: 1,
                    else: "$deaths"
                  }
                }
              ]
            }
          },
          goldEarned: { $avg: "$goldEarned" },
          minion: {
            $avg: { $sum: ["$totalMinionsKilled", "$neutralMinionsKilled"] }
          },
          visionScore: { $avg: "$visionScore" },
          damageDealtToObjectives: { $avg: "$damageDealtToObjectives" },
          totalDamageTaken: { $avg: "$totalDamageTaken" },
          totalDamageDealtToChampions: { $avg: "$totalDamageDealtToChampions" },
          doubleKills: { $sum: "$doubleKills" },
          tripleKills: { $sum: "$tripleKills" },
          quadraKills: { $sum: "$quadraKills" },
          pentaKills: { $sum: "$pentaKills" },
          tenKills: {
            $sum: {
              $cond: {
                if: { $gte: ["$kills", 10] },
                then: 1,
                else: 0
              }
            }
          }
        }
      },
      {
        $merge: {
          into: "SummonerSeasonTen",
          on: "_id",
          whenMatched: "replace",
          whenNotMatched: "insert"
        }
      }
    ]);

    if (data) {
      return await { status: 1 };
    } else {
      return await { status: 0 };
    }
    // await ParticipantStats.aggregate([
    //   {
    //     $group: {
    //       _id: { championId: "$championId", summonerId: "$summonerId" },
    //       count: { $sum: 1 },
    //       kda: {
    //         $avg: {
    //           $divide: [
    //             { $sum: ["$kills", "$assists"] },
    //             {
    //               $cond: {
    //                 if: { $eq: ["$deaths", 0] },
    //                 then: 1,
    //                 else: "$deaths"
    //               }
    //             }
    //           ]
    //         }
    //       },
    //       goldEarned: { $avg: "$goldEarned" },
    //       minion: {
    //         $avg: { $sum: ["$totalMinionsKilled", "$neutralMinionsKilled"] }
    //       },
    //       visionScore: { $avg: "$visionScore" },
    //       damageDealtToObjectives: { $avg: "$damageDealtToObjectives" },
    //       totalDamageTaken: { $avg: "$totalDamageTaken" },
    //       totalDamageDealtToChampions: { $avg: "$totalDamageDealtToChampions" },
    //       doubleKills: { $sum: "$doubleKills" },
    //       tripleKills: { $sum: "$tripleKills" },
    //       quadraKills: { $sum: "$quadraKills" },
    //       pentaKills: { $sum: "$pentaKills" },
    //       tenKills: {
    //         $sum: {
    //           $cond: {
    //             if: { $gte: ["$kills", 10] },
    //             then: 1,
    //             else: 0
    //           }
    //         }
    //       }
    //     }
    //   },
    //   {
    //     $merge: {
    //       into: "SummonerSeasonTen",
    //       on: "_id",
    //       whenMatched: "replace",
    //       whenNotMatched: "insert"
    //     }
    //   }
    // ]);
  }
  // rankV1: async (parent, { data: { region } }, { ParticipantStats }) => {
  //   await ParticipantStats.aggregate([
  //     {
  //       $group: {
  //         _id: { championId: "$championId", summonerId: "$summoneId" },
  //         count: { $sum: 1 },
  //         kda: {
  //           $avg: {
  //             $divide: [
  //               { $sum: ["$kills", "$assists"] },
  //               {
  //                 $cond: {
  //                   if: { $eq: ["$deaths", 0] },
  //                   then: 1,
  //                   else: "$deaths"
  //                 }
  //               }
  //             ]
  //           }
  //         }
  //       }
  //     }
  //   ]);
  //   // await ParticipantStats.aggregate([
  //   //   {
  //   //     $group: {
  //   //       _id: { champion: "$championId", summonerId: "$summonerId" },
  //   //       count: { $sum: 1 },

  //   //       ortKda: {
  //   //         $avg: {
  //   //           $divide: [
  //   //             { $sum: ["$kills", "$assists"] },
  //   //             {
  //   //               $cond: {
  //   //                 if: { $eq: ["$deaths", 0] },
  //   //                 then: 1,
  //   //                 else: "$deaths"
  //   //               }
  //   //             }
  //   //           ]
  //   //         }
  //   //       },
  //   //       ssKda: {
  //   //         $stdDevSamp: {
  //   //           $divide: [
  //   //             { $sum: ["$kills", "$assists"] },
  //   //             {
  //   //               $cond: {
  //   //                 if: { $eq: ["$deaths", 0] },
  //   //                 then: 1,
  //   //                 else: "$deaths"
  //   //               }
  //   //             }
  //   //           ]
  //   //         }
  //   //       },
  //   //       ortGold: { $avg: "$goldEarned" },
  //   //       ssGold: { $stdDevSamp: "$goldEarned" },
  //   //       ortVision: { $avg: "$visionScore" },
  //   //       ssVision: { $stdDevSamp: "$visionScore" },
  //   //       ortMinion: {
  //   //         $avg: { $sum: ["$totalMinionsKilled", "$neutralMinionsKilled"] }
  //   //       },
  //   //       ssMinion: {
  //   //         $stdDevSamp: {
  //   //           $sum: ["$totalMinionsKilled", "$neutralMinionsKilled"]
  //   //         }
  //   //       },
  //   //       ortDObjective: { $avg: "$damageDealtToObjectives" },
  //   //       ssDObjective: { $stdDevSamp: "$damageDealtToObjectives" },
  //   //       ortDTaken: { $avg: "$totalDamageTaken" },
  //   //       ssDTaken: { $stdDevSamp: "$totalDamageTaken" },
  //   //       ortDChampion: { $avg: "$totalDamageDealtToChampions" },
  //   //       ssDChampion: { $stdDevSamp: "$totalDamageDealtToChampions" }
  //   //     }
  //   //   }
  //   // ]).exec(async (err, result) => {
  //   //   console.log(result);
  //   // });
  //   await ParticipantStats.aggregate([
  //     {
  //       $group: {
  //         _id: { champion: "$championId" },
  //         ortKda: {
  //           $avg: {
  //             $divide: [
  //               { $sum: ["$kills", "$assists"] },
  //               {
  //                 $cond: {
  //                   if: { $eq: ["$deaths", 0] },
  //                   then: 1,
  //                   else: "$deaths"
  //                 }
  //               }
  //             ]
  //           }
  //         },
  //         ssKda: {
  //           $stdDevSamp: {
  //             $divide: [
  //               { $sum: ["$kills", "$assists"] },
  //               {
  //                 $cond: {
  //                   if: { $eq: ["$deaths", 0] },
  //                   then: 1,
  //                   else: "$deaths"
  //                 }
  //               }
  //             ]
  //           }
  //         },
  //         ortGold: { $avg: "$goldEarned" },
  //         ssGold: { $stdDevSamp: "$goldEarned" },
  //         ortVision: { $avg: "$visionScore" },
  //         ssVision: { $stdDevSamp: "$visionScore" },
  //         ortMinion: {
  //           $avg: { $sum: ["$totalMinionsKilled", "$neutralMinionsKilled"] }
  //         },
  //         ssMinion: {
  //           $stdDevSamp: {
  //             $sum: ["$totalMinionsKilled", "$neutralMinionsKilled"]
  //           }
  //         },
  //         ortDObjective: { $avg: "$damageDealtToObjectives" },
  //         ssDObjective: { $stdDevSamp: "$damageDealtToObjectives" },
  //         ortDTaken: { $avg: "$totalDamageTaken" },
  //         ssDTaken: { $stdDevSamp: "$totalDamageTaken" },
  //         ortDChampion: { $avg: "$totalDamageDealtToChampions" },
  //         ssDChampion: { $stdDevSamp: "$totalDamageDealtToChampions" }
  //       }
  //     }
  //   ]).exec(async (err, result) => {
  //     if (err) {
  //       return next(err);
  //     } else {
  //       await result.map(key => {
  //         ParticipantStats.aggregate([
  //           {
  //             $match: { championId: key._id.champion }
  //           },
  //           {
  //             $group: {
  //               _id: { championId: "$championId", summonerId: "$summonerId" },
  //               count: { $sum: 1 },
  //               kills: { $sum: "$kills" },
  //               deaths: { $sum: "$deaths" },
  //               assists: { $sum: "$assists" },
  //               totalDamageDealtToChampions: {
  //                 $avg: "$totalDamageDealtToChampions"
  //               },
  //               totalDamageTaken: { $avg: "$totalDamageTaken" },
  //               damageDealtToObjectives: { $avg: "$damageDealtToObjectives" },
  //               minionsKilled: {
  //                 $avg: {
  //                   $sum: ["$totalMinionsKilled", "$neutralMinionsKilled"]
  //                 }
  //               },
  //               goldEarned: { $avg: "$goldEarned" },
  //               visionScore: { $avg: "$visionScore" }
  //             }
  //           },
  //           //{$match: { count: { $gte: 7 }}},
  //           {
  //             $project: {
  //               _id: true,
  //               kda: {
  //                 $divide: [
  //                   { $sum: ["$kills", "$assists"] },
  //                   {
  //                     $cond: {
  //                       if: { $eq: ["$deaths", 0] },
  //                       then: 1,
  //                       else: "$deaths"
  //                     }
  //                   }
  //                 ]
  //               },
  //               totalDamageDealtToChampions: true,
  //               totalDamageTaken: true,
  //               damageDealtToObjectives: true,
  //               minionsKilled: true,
  //               goldEarned: true,
  //               visionScore: true
  //             }
  //           },
  //           {
  //             $project: {
  //               _id: true,
  //               spKda: {
  //                 $sum: [
  //                   {
  //                     $multiply: [
  //                       {
  //                         $divide: [
  //                           { $subtract: ["$kda", key.ortKda] },
  //                           {
  //                             $cond: {
  //                               if: { $eq: [key.ssKda, 0] },
  //                               then: 1,
  //                               else: key.ssKda
  //                             }
  //                           }
  //                         ]
  //                       },
  //                       10
  //                     ]
  //                   },
  //                   50
  //                 ]
  //               },
  //               spGold: {
  //                 $sum: [
  //                   {
  //                     $multiply: [
  //                       {
  //                         $divide: [
  //                           { $subtract: ["$goldEarned", key.ortGold] },
  //                           {
  //                             $cond: {
  //                               if: { $eq: [key.ssGold, 0] },
  //                               then: 1,
  //                               else: key.ssGold
  //                             }
  //                           }
  //                         ]
  //                       },
  //                       10
  //                     ]
  //                   },
  //                   50
  //                 ]
  //               },
  //               spVision: {
  //                 $sum: [
  //                   {
  //                     $multiply: [
  //                       {
  //                         $divide: [
  //                           { $subtract: ["$visionScore", key.ortVision] },
  //                           {
  //                             $cond: {
  //                               if: { $eq: [key.ssVision, 0] },
  //                               then: 1,
  //                               else: key.ssVision
  //                             }
  //                           }
  //                         ]
  //                       },
  //                       10
  //                     ]
  //                   },
  //                   50
  //                 ]
  //               },
  //               spMinion: {
  //                 $sum: [
  //                   {
  //                     $multiply: [
  //                       {
  //                         $divide: [
  //                           { $subtract: ["$minionsKilled", key.ortMinion] },
  //                           {
  //                             $cond: {
  //                               if: { $eq: [key.ssMinion, 0] },
  //                               then: 1,
  //                               else: key.ssMinion
  //                             }
  //                           }
  //                         ]
  //                       },
  //                       10
  //                     ]
  //                   },
  //                   50
  //                 ]
  //               },
  //               spDObjective: {
  //                 $sum: [
  //                   {
  //                     $multiply: [
  //                       {
  //                         $divide: [
  //                           {
  //                             $subtract: [
  //                               "$damageDealtToObjectives",
  //                               key.ortDObjective
  //                             ]
  //                           },
  //                           {
  //                             $cond: {
  //                               if: { $eq: [key.ssDObjective, 0] },
  //                               then: 1,
  //                               else: key.ssDObjective
  //                             }
  //                           }
  //                         ]
  //                       },
  //                       10
  //                     ]
  //                   },
  //                   50
  //                 ]
  //               },
  //               spDTaken: {
  //                 $sum: [
  //                   {
  //                     $multiply: [
  //                       {
  //                         $divide: [
  //                           { $subtract: ["$totalDamageTaken", key.ortDTaken] },
  //                           {
  //                             $cond: {
  //                               if: { $eq: [key.ssDTaken, 0] },
  //                               then: 1,
  //                               else: key.ssDTaken
  //                             }
  //                           }
  //                         ]
  //                       },
  //                       10
  //                     ]
  //                   },
  //                   50
  //                 ]
  //               },
  //               spDChampion: {
  //                 $sum: [
  //                   {
  //                     $multiply: [
  //                       {
  //                         $divide: [
  //                           {
  //                             $subtract: [
  //                               "$totalDamageDealtToChampions",
  //                               key.ortDChampion
  //                             ]
  //                           },
  //                           {
  //                             $cond: {
  //                               if: { $eq: [key.ssDChampion, 0] },
  //                               then: 1,
  //                               else: key.ssDChampion
  //                             }
  //                           }
  //                         ]
  //                       },
  //                       10
  //                     ]
  //                   },
  //                   50
  //                 ]
  //               },
  //               totalDamageDealtToChampions: true,
  //               totalDamageTaken: true,
  //               damageDealtToObjectives: true,
  //               minionsKilled: true,
  //               goldEarned: true,
  //               visionScore: true,
  //               kda: true
  //             }
  //           },
  //           {
  //             $project: {
  //               _id: true,
  //               totalDamageDealtToChampions: true,
  //               totalDamageTaken: true,
  //               damageDealtToObjectives: true,
  //               minionsKilled: true,
  //               goldEarned: true,
  //               visionScore: true,
  //               kda: true,
  //               asp: {
  //                 $sum: [
  //                   { $multiply: ["$spDChampion", 0.05] },
  //                   { $multiply: ["$spDTaken", 0.05] },
  //                   { $multiply: ["$spDObjective", 0.05] },
  //                   { $multiply: ["$spMinion", 0.3] },
  //                   { $multiply: ["$spKda", 0.3] },
  //                   { $multiply: ["$spGold", 0.1] },
  //                   { $multiply: ["$spVision", 0.15] }
  //                 ]
  //               }
  //             }
  //           },
  //           {
  //             $group: {
  //               _id: { championId: "$_id.championId" },
  //               ortAsp: { $avg: "$asp" },
  //               maxAsp: { $max: "$asp" },
  //               ssAsp: { $stdDevSamp: "$asp" },
  //               itemsSold: {
  //                 $push: {
  //                   _id: "$_id",
  //                   asp: "$asp",
  //                   totalDamageDealtToChampions: "$totalDamageDealtToChampions",
  //                   totalDamageTaken: "$totalDamageTaken",
  //                   damageDealtToObjectives: "$damageDealtToObjectives",
  //                   minionsKilled: "$minionsKilled",
  //                   goldEarned: "$goldEarned",
  //                   visionScore: "$visionScore",
  //                   kda: "$kda"
  //                 }
  //               }
  //             }
  //           },
  //           { $unwind: "$itemsSold" },
  //           {
  //             $project: {
  //               _id: {
  //                 championId: "$itemsSold._id.championId",
  //                 summonerId: "$itemsSold._id.summonerId"
  //               },
  //               ortAsp: true,
  //               maxAsp: true,
  //               ssAsp: true,
  //               asp: "$itemsSold.asp",
  //               totalDamageDealtToChampions:
  //                 "$itemsSold.totalDamageDealtToChampions",
  //               totalDamageTaken: "$itemsSold.totalDamageTaken",
  //               damageDealtToObjectives: "$itemsSold.damageDealtToObjectives",
  //               minionsKilled: "$itemsSold.minionsKilled",
  //               goldEarned: "$itemsSold.goldEarned",
  //               visionScore: "$itemsSold.visionScore",
  //               kda: "$itemsSold.kda"
  //             }
  //           },
  //           {
  //             $project: {
  //               _id: true,
  //               totalDamageDealtToChampions: true,
  //               totalDamageTaken: true,
  //               damageDealtToObjectives: true,
  //               minionsKilled: true,
  //               goldEarned: true,
  //               visionScore: true,
  //               kda: true,
  //               point: {
  //                 $sum: [
  //                   {
  //                     $divide: [
  //                       {
  //                         $multiply: [
  //                           {
  //                             $subtract: [
  //                               {
  //                                 $multiply: [
  //                                   { $subtract: ["$asp", "$ortAsp"] },
  //                                   2
  //                                 ]
  //                               },
  //                               "$ssAsp"
  //                             ]
  //                           },
  //                           10
  //                         ]
  //                       },
  //                       {
  //                         $cond: {
  //                           if: {
  //                             $eq: [
  //                               {
  //                                 $subtract: [
  //                                   {
  //                                     $multiply: [
  //                                       { $subtract: ["$maxAsp", "$ortAsp"] },
  //                                       2
  //                                     ]
  //                                   },
  //                                   "$ssAsp"
  //                                 ]
  //                               },
  //                               0
  //                             ]
  //                           },
  //                           then: 1,
  //                           else: {
  //                             $subtract: [
  //                               {
  //                                 $multiply: [
  //                                   { $subtract: ["$maxAsp", "$ortAsp"] },
  //                                   2
  //                                 ]
  //                               },
  //                               "$ssAsp"
  //                             ]
  //                           }
  //                         }
  //                       }
  //                     ]
  //                   },
  //                   90
  //                 ]
  //               }
  //             }
  //           },

  //           {
  //             $merge: {
  //               into: "SummonerChampionPoint",
  //               on: "_id",
  //               whenMatched: "replace",
  //               whenNotMatched: "insert"
  //             }
  //           }
  //         ]).exec((error, results) => {
  //           if (error) {
  //             return next(error);
  //           }
  //         });
  //       });
  //     }
  //   });

  //   return await { status: 1 };
  // }
};
