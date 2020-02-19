const PolygonLookup = require("polygon-lookup");
class Fonksiyon {
  async role(matchJsonParse, timelineUrlParse) {
    const role_composition = [
      "JUNGLE_NONE",
      "TOP_SOLO",
      "MIDDLE_SOLO",
      "BOTTOM_DUO_CARRY",
      "BOTTOM_DUO_SUPPORT"
    ];
    const clean_roles = {
      JUNGLE_NONE: "jungle",
      TOP_SOLO: "top",
      MIDDLE_SOLO: "mid",
      BOTTOM_DUO_CARRY: "bot",
      BOTTOM_DUO_SUPPORT: "supp"
    };
    const spells = {
      "spell-21": 0,
      "spell-1": 0,
      "spell-14": 0,
      "spell-3": 0,
      "spell-4": 0,
      "spell-6": 0,
      "spell-7": 0,
      "spell-11": 0,
      "spell-12": 0
    };


    const featureCollection = {
      type: "FeatureCollection",
      features: [
        {
          type: "Feature",
          properties: { id: "bar" },
          geometry: {
            type: "Polygon",
            coordinates: [
              [
                [4200, 3500],
                [11300, 10500],
                [13200, 13200],
                [10500, 11300],
                [3300, 4400],
                [1600, 1600]
              ]
            ]
          }
        }
      ]
    };
    const topCollection = {
      type: "FeatureCollection",
      features: [
        {
          type: "Feature",
          properties: { id: "bar" },
          geometry: {
            type: "Polygon",
            coordinates: [
              [
                [-120, 1600],
                [-120, 14980],
                [13200, 14980],
                [13200, 13200],
                [4000, 13200],
                [1600, 11000],
                [1600, 1600]
              ]
            ]
          }
        }
      ]
    };
    const botCollection = {
      type: "FeatureCollection",
      features: [
        {
          type: "Feature",
          properties: { id: "bar" },
          geometry: {
            type: "Polygon",
            coordinates: [
              [
                [1600, -120],
                [14870, -120],
                [14870, 13200],
                [13200, 13200],
                [13270, 4000],
                [10500, 1700],
                [1600, 1600]
              ]
            ]
          }
        }
      ]
    };
    const jung1Collection = {
      type: "FeatureCollection",
      features: [
        {
          type: "Feature",
          properties: { id: "bar" },
          geometry: {
            type: "Polygon",
            coordinates: [
              [
                [1600, 5000],
                [1600, 11000],
                [4000, 13200],
                [9800, 13200],
                [10500, 11300],
                [3300, 4400]
              ]
            ]
          }
        }
      ]
    };
    const jung2Collection = {
      type: "FeatureCollection",
      features: [
        {
          type: "Feature",
          properties: { id: "bar" },
          geometry: {
            type: "Polygon",
            coordinates: [
              [
                [5000, 1700],
                [4200, 3500],
                [11300, 10500],
                [13270, 9900],
                [13270, 4000],
                [10500, 1700]
              ]
            ]
          }
        }
      ]
    };
    const midlane = new PolygonLookup(featureCollection);
    const toplane = new PolygonLookup(topCollection);
    const botlane = new PolygonLookup(botCollection);
    const jungle1 = new PolygonLookup(jung1Collection);
    const jungle2 = new PolygonLookup(jung2Collection);

    const overUsedItems = {
      BOTTOM_DUO_SUPPORT: [
        "3050",
        "3069",
        "3092",
        "3096",
        "3097",
        "3098",
        "3105",
        "3107",
        "3114",
        "3222",
        "3382",
        "3401",
        "3504",
        "3850",
        "3851",
        "3853",
        "3854",
        "3855",
        "3857",
        "3858",
        "3859",
        "3860",
        "3862",
        "3863",
        "3864"
      ],
      JUNGLE_NONE: [
        "1039",
        "1041",
        "1400",
        "1401",
        "1402",
        "1412",
        "1413",
        "1414",
        "1416",
        "1419",
        "2057",
        "3706",
        "3715"
      ],
      TOP_SOLO: ["3068", "3161", "3196", "3373", "3379"],
      BOTTOM_DUO_CARRY: ["2319", "3004", "3042", "3095", "3389"],
      MIDDLE_SOLO: ["3197"]
    };
    const mostlyUsedItems = {
      BOTTOM_DUO_SUPPORT: [
        "1004",
        "2065",
        "2403",
        "3024",
        "3028",
        "3109",
        "3117",
        "3174",
        "3190",
        "3383",
        "3801"
      ],
      JUNGLE_NONE: ["3083", "3380", "3513"],
      TOP_SOLO: [
        "2053",
        "3022",
        "3056",
        "3074",
        "3387",
        "3512",
        "3748",
        "3751",
        "3812"
      ],
      BOTTOM_DUO_CARRY: [
        "1042",
        "1043",
        "1051",
        "1055",
        "1083",
        "2011",
        "2015",
        "2060",
        "2061",
        "3006",
        "3025",
        "3031",
        "3046",
        "3072",
        "3085",
        "3086",
        "3087",
        "3094",
        "3124",
        "3139",
        "3140",
        "3144",
        "3153",
        "3363",
        "3371",
        "3508"
      ],
      MIDDLE_SOLO: [
        "1056",
        "3003",
        "3027",
        "3030",
        "3040",
        "3198",
        "3285",
        "3390"
      ]
    };

    const underUsedItems = {
      BOTTOM_DUO_SUPPORT: [
        "1011",
        "1018",
        "1036",
        "1037",
        "1038",
        "1039",
        "1041",
        "1042",
        "1043",
        "1051",
        "1053",
        "1054",
        "1055",
        "1056",
        "1057",
        "1058",
        "1083",
        "1400",
        "1401",
        "1402",
        "1412",
        "1413",
        "1414",
        "1416",
        "1419",
        "2011",
        "2015",
        "2033",
        "2057",
        "2058",
        "2059",
        "2061",
        "2062",
        "2140",
        "2319",
        "2420",
        "2421",
        "3001",
        "3004",
        "3006",
        "3020",
        "3022",
        "3025",
        "3026",
        "3027",
        "3031",
        "3033",
        "3035",
        "3036",
        "3040",
        "3042",
        "3044",
        "3046",
        "3047",
        "3052",
        "3053",
        "3057",
        "3065",
        "3068",
        "3071",
        "3072",
        "3074",
        "3075",
        "3076",
        "3077",
        "3078",
        "3083",
        "3085",
        "3086",
        "3087",
        "3089",
        "3091",
        "3094",
        "3095",
        "3100",
        "3101",
        "3102",
        "3115",
        "3123",
        "3124",
        "3135",
        "3139",
        "3140",
        "3142",
        "3143",
        "3144",
        "3146",
        "3152",
        "3153",
        "3155",
        "3156",
        "3161",
        "3165",
        "3193",
        "3194",
        "3196",
        "3197",
        "3198",
        "3211",
        "3285",
        "3340",
        "3363",
        "3371",
        "3373",
        "3374",
        "3379",
        "3380",
        "3384",
        "3386",
        "3387",
        "3389",
        "3508",
        "3513",
        "3706",
        "3715",
        "3742",
        "3748",
        "3751",
        "3812",
        "3814",
        "3907",
        "3916"
      ],
      JUNGLE_NONE: [
        "1004",
        "1006",
        "1018",
        "1051",
        "1053",
        "1054",
        "1055",
        "1056",
        "1083",
        "2003",
        "2004",
        "2010",
        "2011",
        "2013",
        "2015",
        "2033",
        "2053",
        "2056",
        "2058",
        "2059",
        "2060",
        "2061",
        "2062",
        "2065",
        "2319",
        "2403",
        "2422",
        "2423",
        "2424",
        "3003",
        "3004",
        "3006",
        "3009",
        "3024",
        "3025",
        "3027",
        "3028",
        "3030",
        "3031",
        "3040",
        "3042",
        "3046",
        "3050",
        "3056",
        "3068",
        "3069",
        "3070",
        "3072",
        "3086",
        "3087",
        "3092",
        "3094",
        "3095",
        "3096",
        "3097",
        "3098",
        "3105",
        "3107",
        "3114",
        "3115",
        "3116",
        "3123",
        "3124",
        "3139",
        "3140",
        "3146",
        "3152",
        "3153",
        "3158",
        "3161",
        "3190",
        "3196",
        "3197",
        "3198",
        "3222",
        "3285",
        "3301",
        "3302",
        "3363",
        "3371",
        "3373",
        "3379",
        "3382",
        "3389",
        "3390",
        "3401",
        "3504",
        "3508",
        "3751",
        "3801",
        "3802",
        "3812",
        "3905",
        "3907"
      ],
      TOP_SOLO: [
        "1004",
        "1039",
        "1041",
        "1042",
        "1051",
        "1400",
        "1401",
        "1402",
        "1412",
        "1413",
        "1414",
        "1416",
        "1419",
        "2003",
        "2015",
        "2055",
        "2057",
        "2065",
        "2319",
        "2423",
        "3004",
        "3006",
        "3009",
        "3028",
        "3031",
        "3041",
        "3042",
        "3046",
        "3050",
        "3069",
        "3072",
        "3085",
        "3086",
        "3092",
        "3094",
        "3095",
        "3096",
        "3097",
        "3098",
        "3100",
        "3105",
        "3107",
        "3109",
        "3113",
        "3114",
        "3117",
        "3124",
        "3139",
        "3145",
        "3153",
        "3158",
        "3174",
        "3190",
        "3197",
        "3222",
        "3285",
        "3303",
        "3363",
        "3364",
        "3371",
        "3374",
        "3380",
        "3382",
        "3386",
        "3388",
        "3389",
        "3390",
        "3401",
        "3504",
        "3513",
        "3706",
        "3715",
        "3801",
        "3905"
      ],
      BOTTOM_DUO_CARRY: [
        "1001",
        "1004",
        "1006",
        "1011",
        "1026",
        "1027",
        "1028",
        "1029",
        "1031",
        "1039",
        "1041",
        "1052",
        "1056",
        "1058",
        "1082",
        "1400",
        "1401",
        "1402",
        "1412",
        "1413",
        "1414",
        "1416",
        "1419",
        "2033",
        "2053",
        "2055",
        "2057",
        "2065",
        "2138",
        "2139",
        "2403",
        "3001",
        "3003",
        "3010",
        "3020",
        "3024",
        "3027",
        "3028",
        "3030",
        "3040",
        "3041",
        "3044",
        "3047",
        "3050",
        "3052",
        "3053",
        "3056",
        "3057",
        "3065",
        "3067",
        "3068",
        "3069",
        "3070",
        "3071",
        "3074",
        "3075",
        "3076",
        "3077",
        "3078",
        "3082",
        "3083",
        "3089",
        "3092",
        "3096",
        "3097",
        "3098",
        "3100",
        "3102",
        "3105",
        "3107",
        "3108",
        "3109",
        "3110",
        "3111",
        "3113",
        "3114",
        "3116",
        "3117",
        "3134",
        "3135",
        "3136",
        "3142",
        "3143",
        "3147",
        "3151",
        "3152",
        "3157",
        "3161",
        "3165",
        "3174",
        "3190",
        "3191",
        "3193",
        "3194",
        "3196",
        "3197",
        "3198",
        "3211",
        "3222",
        "3285",
        "3303",
        "3340",
        "3364",
        "3373",
        "3374",
        "3379",
        "3380",
        "3382",
        "3383",
        "3387",
        "3390",
        "3401",
        "3504",
        "3512",
        "3513",
        "3706",
        "3715",
        "3742",
        "3748",
        "3751",
        "3800",
        "3801",
        "3812",
        "3814",
        "3905",
        "3907",
        "3916"
      ],
      MIDDLE_SOLO: [
        "1004",
        "1006",
        "1011",
        "1029",
        "1031",
        "1033",
        "1039",
        "1041",
        "1042",
        "1043",
        "1051",
        "1055",
        "1057",
        "1083",
        "1400",
        "1401",
        "1402",
        "1412",
        "1413",
        "1414",
        "1416",
        "1419",
        "2010",
        "2011",
        "2013",
        "2015",
        "2053",
        "2056",
        "2057",
        "2058",
        "2060",
        "2061",
        "2062",
        "2065",
        "2138",
        "2140",
        "2319",
        "3004",
        "3006",
        "3009",
        "3010",
        "3022",
        "3024",
        "3025",
        "3028",
        "3042",
        "3046",
        "3047",
        "3050",
        "3056",
        "3065",
        "3067",
        "3068",
        "3069",
        "3071",
        "3072",
        "3074",
        "3075",
        "3076",
        "3082",
        "3083",
        "3085",
        "3086",
        "3092",
        "3094",
        "3095",
        "3096",
        "3097",
        "3098",
        "3101",
        "3105",
        "3107",
        "3109",
        "3110",
        "3114",
        "3117",
        "3123",
        "3124",
        "3139",
        "3143",
        "3144",
        "3153",
        "3161",
        "3174",
        "3190",
        "3193",
        "3194",
        "3196",
        "3211",
        "3222",
        "3301",
        "3364",
        "3373",
        "3379",
        "3382",
        "3383",
        "3387",
        "3389",
        "3401",
        "3504",
        "3508",
        "3512",
        "3513",
        "3706",
        "3715",
        "3742",
        "3751",
        "3800",
        "3801"
      ]
    };

    const get_positions = async timeline => {
      const frames = timeline["frames"];
      const participants_positions = {
        1: [],
        2: [],
        3: [],
        4: [],
        5: [],
        6: [],
        7: [],
        8: [],
        9: [],
        10: []
      };

      function* range(start, end) {
        for (let i = start; i <= end; i++) {
          yield i;
        }
      }
      for (let i of range(1, 11)) {
        for (let k in frames[i]["participantFrames"]) {
          const participantId = await frames[i]["participantFrames"][k][
            "participantId"
          ];
          let position = null;

          const coordx = frames[i]["participantFrames"][k]["position"]["x"];
          const coordy = frames[i]["participantFrames"][k]["position"]["y"];

          if (
            jungle1.search(coordx, coordy) ||
            jungle2.search(coordx, coordy)
          ) {
            position = "jungle";
          } else if (midlane.search(coordx, coordy)) {
            position = "mid";
          } else if (toplane.search(coordx, coordy)) {
            position = "top";
          } else if (botlane.search(coordx, coordy)) {
            position = "bot";
          }

          participants_positions[Number(participantId)].push(position);
        }
      }

      return participants_positions;
    };

    const get_most_frequent_lane = async participants_positions => {
      let most_frequent_lane = {};

      for (let participant_id in participants_positions) {
        let lane_frequency = { mid: 0, top: 0, bot: 0, jungle: 0 };
        for (let lane of participants_positions[participant_id]) {
          if (lane) {
            lane_frequency[lane] += 1;
          }
        }
        const max = Math.max.apply(
          null,
          Object.keys(lane_frequency).map(function(x) {
            return lane_frequency[x];
          })
        );

        const mx = Object.keys(lane_frequency).filter(function(x) {
          return lane_frequency[x] == max;
        })[0];
        most_frequent_lane[participant_id] = mx;
      }

      return await most_frequent_lane;
    };

    const get_lane_frequencies = async participants_positions => {
      let most_frequent_lane = {};

      for (let participant_id in participants_positions) {
        let lane_frequency = { mid: 0, top: 0, bot: 0, jungle: 0 };
        for (let lane of participants_positions[participant_id]) {
          if (lane) {
            lane_frequency[lane] += 1;
          }
        }
        most_frequent_lane[participant_id] = lane_frequency;
      }

      return await most_frequent_lane;
    };

    const get_stats_at_10 = async timeline => {
      const participant_frame = timeline["frames"][10]["participantFrames"];
      let stats_at_10 = {};

      for (let k in participant_frame) {
        const participantId = participant_frame[k]["participantId"];

         const minion =
           participant_frame[k]["minionsKilled"] > 0
             ? participant_frame[k]["jungleMinionsKilled"] /
               (participant_frame[k]["minionsKilled"] +
                 participant_frame[k]["jungleMinionsKilled"])
             : 0;

        const row = {
          minionsKilled: participant_frame[k]["minionsKilled"]> 45 ? 1 : 0,
          jungleMinionsKilled: participant_frame[k]["jungleMinionsKilled"]> 30 ? 1 : 0,
           jungleMinionRatio: minion
        };

        stats_at_10[participantId] = row;
      }

      return stats_at_10;
    };

    const get_features = async (match, timeline) => {
      let participants_features_list = [];
      const players_positions = await get_positions(timeline);
      const player_most_frequent_lane = await get_most_frequent_lane(
        players_positions
      );
      const player_lane_frequencies = await get_lane_frequencies(
        players_positions
      );

      const player_stats = await get_stats_at_10(timeline);

      for (let participant of match["participants"]) {
        let participant_features = {};
        const participant_id = participant["participantId"];
        const lanes = ["jungle", "top", "mid", "bot"];

        for (let lane of lanes) {
          participant_features["most-frequent-" + lane] = 0;
        }

        participant_features[
          "most-frequent-" + player_most_frequent_lane[participant_id]
        ] = 1;

        const entries = Object.entries(player_lane_frequencies[participant_id]);
        for (const [k, b] of entries) {
          participant_features["lane-frequency-" + k] = b;
        }

        for (const role of role_composition) {
          participant_features["has-item-overUsed-" + role] = 0;
          participant_features["has-item-mostlyUsed-" + role] = 0;
          participant_features["has-item-underUsed-" + role] = 0;
        }

        function* range(start, end) {
          for (let i = start; i <= end; i++) {
            yield i;
          }
        }
        for (let i of range(0, 7)) {
          if (participant["stats"]["item" + String(i)] > 0) {
            for (const role of role_composition) {
              if (
                overUsedItems[role].includes(
                  String(participant["stats"]["item" + String(i)])
                )
              ) {
                participant_features["has-item-overUsed-" + role] = 1;
              }

              if (
                mostlyUsedItems[role].includes(
                  String(participant["stats"]["item" + String(i)])
                )
              ) {
                participant_features["has-item-mostlyUsed-" + role] = 1;
              }

              if (
                underUsedItems[role].includes(
                  String(participant["stats"]["item" + String(i)])
                )
              ) {
                participant_features["has-item-underUsed-" + role] = 1;
              }
            }
          }
        }

        participant_features = { ...participant_features, ...spells };

        if (participant["spell1Id"] > 0) {
          participant_features["spell-" + String(participant["spell1Id"])] = 1;
          participant_features["spell-" + String(participant["spell2Id"])] = 1;
        }

        participant_features = {
          ...participant_features,
          ...player_stats[participant_id]
        };
        participant_features["participantId"] = participant_id;
        delete participant_features["participantId"]
        //console.log(participant_features["minionsKilled"])
        //delete participant_features["jungleMinionsKilled"]
        let ordered=[]
        //console.log(participant_features)
        Object.keys(participant_features)
        .sort()
        .forEach(function(key) {
          //ordered[key]=participant_features[key]
          
          ordered.push(participant_features[key])
        });
        participants_features_list.push(ordered);

        

        // for (const [k , v] of player_lane_frequencies[participant_id]) {
        //   console.log(k,v)
        // }
      }

      return participants_features_list;
    };



    const ab = await get_features(matchJsonParse, timelineUrlParse)
    

    return ab;
  }
}

module.exports = {
  Fonksiyon
};
