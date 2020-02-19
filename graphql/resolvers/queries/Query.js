const Query = {
  //USER Query
  activeUser: async (parent, args, { activeUser, User }) => {
    if (!activeUser) {
      return null;
    }

    return await User.findOne({ email: activeUser.email });
  },
  user: async (parent, args, { User }) => {
    return await User.findById(args.id);
  },
  users: async (parent, args, { User }) => {
    return await User.find({}).sort({ username: "desc" });
  },
};

module.exports = Query;
