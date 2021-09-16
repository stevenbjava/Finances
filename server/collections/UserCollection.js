const UserCollection = (mongoose, dateUtilities, authenticationUtilities) => {
  const Schema = mongoose.Schema;

  const userSchema = new Schema({
    email: { type: String, required: true, unique: true },
    password: { type: String, required: true },
    name: { type: String, required: true },
    status: { type: String, required: true },
    lastLogin: { type: String },
    maidenName: { type: String },
    petName: { type: String },
    favoriteFood: { type: String },
  });

  const userModel = mongoose.model("user", userSchema);

  const login = async (data) => {
    const user = await userModel
      .findOne({
        email: data.email,
        password: data.password,
      })
      .lean()
      .exec();

    let message;

    if (user) {
      if (user.status === "suspended") {
        message = `User ${user.name} has been suspended`;
      } else {
        const value = await updateLastLogin(user);
        message = value.message;
      }
    } else {
      message = `Failed to login user with email: ${data.email}`;
    }

    return { user, message };
  };

  const updateLastLogin = async (user) => {
    user.lastLogin = dateUtilities.getTodaysDateTime();

    userModel.where({ email: user.email }).updateOne(user);

    const message = `Successfully updated user with email: ${user.email}`;
    console.log(message);

    return { user, message };
  };

  const find = async (email) => {
    let message;

    const user = await userModel.find({ email: email }).lean.exec();

    if (user) {
      message = `Found user with email: ${email}`;
    } else {
      message = `Failed to find user with email: ${email}`;
    }

    return { user, message };
  };

  const findAll = async () => {
    const userArray = await userModel.find({}).lean.exec();

    const message = `Found all users`;

    return { userArray, message };
  };

  const create = async (user) => {
    await userModel(user).save();

    const message = `Successfully created user with email: ${user.email}`;

    return message;
  };

  const update = async (user) => {
    await userModel.where({ email: user.email }).updateOne(user, (err, result));

    const message = `Successfully updated user with email: ${user.email}`;

    return message;
  };

  const remove = async (email) => {
    await userModel.remove({ email: email });

    const message = `Successfully deleted user with email: ${email}`;

    return message;
  };

  return Object.freeze({
    login,
    find,
    findAll,
    create,
    update,
    remove,
  });
};

export default UserCollection;
