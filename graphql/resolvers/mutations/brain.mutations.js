const brain = require("brain.js");
const dataForge = require("data-forge");
require("data-forge-fs");

module.exports = {
  brain: async (parent, { data: { brainjs } }, { Brain }) => {
    const dataFrame = dataForge
      .readFileSync("dataset_participants.csv")
      .parseCSV();

    const ddd = dataFrame.dropSeries([
      "participantId",
      "gameId"
    ]);
    const dbc = ddd.toArray();
    const ket = new brain.NeuralNetwork();
    let data = await [];

    for (const [k, v] of dbc.entries()) {
      let bbc = {};
      const gga = [
        parseFloat(v["has-item-mostlyUsed-BOTTOM_DUO_CARRY"]),
        parseFloat(v["has-item-mostlyUsed-BOTTOM_DUO_SUPPORT"]),
        parseFloat(v["has-item-mostlyUsed-JUNGLE_NONE"]),
        parseFloat(v["has-item-mostlyUsed-MIDDLE_SOLO"]),
        parseFloat(v["has-item-mostlyUsed-TOP_SOLO"]),
        parseFloat(v["has-item-overUsed-BOTTOM_DUO_CARRY"]),
        parseFloat(v["has-item-overUsed-BOTTOM_DUO_SUPPORT"]),
        parseFloat(v["has-item-overUsed-JUNGLE_NONE"]),
        parseFloat(v["has-item-overUsed-MIDDLE_SOLO"]),
        parseFloat(v["has-item-overUsed-TOP_SOLO"]),
        parseFloat(v["has-item-underUsed-BOTTOM_DUO_CARRY"]),
        parseFloat(v["has-item-underUsed-BOTTOM_DUO_SUPPORT"]),
        parseFloat(v["has-item-underUsed-JUNGLE_NONE"]),
        parseFloat(v["has-item-underUsed-MIDDLE_SOLO"]),
        parseFloat(v["has-item-underUsed-TOP_SOLO"]),
        parseFloat(v["jungleMinionRatio"]),
        parseFloat(v["jungleMinionsKilled"])> 30 ? 1 : 0,
        parseFloat(v["lane-frequency-bot"]),
        parseFloat(v["lane-frequency-jungle"]),
        parseFloat(v["lane-frequency-mid"]),
        parseFloat(v["lane-frequency-top"]),
        parseFloat(v["minionsKilled"]) > 45 ? 1 : 0,
        parseFloat(v["most-frequent-bot"]),
        parseFloat(v["most-frequent-jungle"]),
        parseFloat(v["most-frequent-mid"]),
        parseFloat(v["most-frequent-top"]),
        parseFloat(v["spell-1"]),
        parseFloat(v["spell-11"]),
        parseFloat(v["spell-12"]),
        parseFloat(v["spell-14"]),
        parseFloat(v["spell-21"]),
        parseFloat(v["spell-3"]),
        parseFloat(v["spell-4"]),
        parseFloat(v["spell-6"]),
        parseFloat(v["spell-7"])
      ];
      bbc["input"] = gga;
      if (v["position"] === "BOTTOM_DUO_CARRY") {
        bbc["output"] = { adc: 1 };
      } else if (v["position"] === "BOTTOM_DUO_SUPPORT") {
        bbc["output"] = { sup: 1 };
      } else if (v["position"] === "JUNGLE_NONE") {
        bbc["output"] = { jung: 1 };
      } else if (v["position"] === "MIDDLE_SOLO") {
        bbc["output"] = { mid: 1 };
      } else if (v["position"] === "TOP_SOLO") {
        bbc["output"] = { top: 1 };
      }
      await data.push(bbc);
    }
    ket.train(data, {
      log: stats => console.log(stats),
      iterations: 800
    });

    const json = ket.toJSON();
    const t = JSON.stringify(json)
    console.log(t)
    await new Brain({
      brain: t
    }).save();

    return { status: 1 };
  }
};
