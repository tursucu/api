const http = require("http");
const express = require("express");
const cors = require("cors");
const mongoose = require("mongoose");
const bodyParser = require("body-parser");
require("dotenv").config();
const { ApolloServer } = require("apollo-server-express");
const { importSchema } = require("graphql-import");
const { makeExecutableSchema } = require("graphql-tools");

const resolvers = require("./graphql/resolvers/index");
const auth = require("./middleware/auth");

const User = require("./models/User/User");

//League
const LeagueEntry = require("./models/Summoner/LeagueEntry");
const MiniSeries = require("./models/Summoner/MiniSeries");
const Summoner = require("./models/Summoner/Summoner");
const MatchReference = require("./models/Summoner/MatchReference");
const Match = require("./models/Summoner/Match");
const PlayerDto = require("./models/Summoner/PlayerDto");
const Participant = require("./models/Summoner/Participant");
const ParticipantStats = require("./models/Summoner/ParticipantStats");
const TeamStats = require("./models/Summoner/TeamStats");
const TeamBans = require("./models/Summoner/TeamBans");
const Event = require("./models/Summoner/Event");
const ParticipantTimelineDto = require("./models/Summoner/ParticipantTimelineDto");
const MatchData = require("./models/Summoner/MatchData");
const MatchTime = require("./models/Summoner/MatchTime");
const Brain = require("./models/Summoner/Brain");

const directiveResolvers = {
  isAuthenticated: async (next, source, args, { activeUser, User }) => {
    if (!activeUser) {
      return null;
    }
    const user = await User.findOne({
      email: activeUser.email
    });
    if (user.authenticated) return next();
    throw new Error(`Must be logged in to view this field`);
  },
  hasRole: async (next, source, { role }, { activeUser, User }) => {
    if (!activeUser) {
      return null;
    }
    const user = await User.findOne({
      email: activeUser.email
    });
    if (role === user.role) return next();
    throw new Error(`Must have role: ${role}, you have role: ${user.role}`);
  }
};
const schema = makeExecutableSchema({
  typeDefs: importSchema("./graphql/schema.graphql"),
  resolvers,
  directiveResolvers
});
const server = new ApolloServer({
  schema,
  playground: true,
  formatError: err => {
    const data = err.originalError.data;
    const message = err.message || "Bir hata oluştu.";
    const error = err.originalError.error || 500;
    return {
      message: message,
      error
    };
  },
  context: ({ req }) => ({
    MatchTime,
    MatchData,
    Brain,
    Event,
    TeamBans,
    TeamStats,
    ParticipantStats,
    Participant,
    Match,
    MatchReference,
    Summoner,
    MiniSeries,
    LeagueEntry,
    User,
    PlayerDto,
    ParticipantTimelineDto,
    activeUser: req.activeUser
  }),
  introspection: true,
  pretty: true
});

mongoose.set("useCreateIndex", true);
mongoose.set("useFindAndModify", false);
mongoose
  .connect(process.env.DB_HOST, {
    useUnifiedTopology: true,
    useNewUrlParser: true
  })
  .then(() => console.log("Connected to MongoDB"))
  .catch(e => console.log(e));

const app = express();
app.use(cors());
app.use(
  bodyParser.urlencoded({
    extended: true
  })
);
app.use(bodyParser.json());

app.use((req, res, next) => {
  res.setHeader("Access-Control-Allow-Origin", "*");
  res.setHeader(
    "Access-Control-Allow-Methods",
    "OPTIONS, GET, POST, PUT, PATCH, DELETE"
  );
  res.setHeader("Access-Control-Allow-Headers", "Content-Type, Authorization");
  res.setHeader("Content-Type", "application/json");
  if (req.method === "OPTIONS") {
    return res.sendStatus(200);
  }

  next();
});

app.use(auth);

//server.applyMiddleware({ app, path: "/v1" });
server.applyMiddleware({ app});
const httpServer = http.createServer(app);
server.installSubscriptionHandlers(httpServer);

httpServer.listen(process.env.PORT || 4001, err => {
  if (err) {
    return err;
  }
  console.log(`🚀 Server ready at http://localhost:4001${server.graphqlPath}`);
});
httpServer.setTimeout(10 * 60 * 1000 * 30);
