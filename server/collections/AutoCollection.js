const AutoCollection = (mongoose, dateUtilities) => {
  const Schema = mongoose.Schema;

  const autoSchema = new Schema({
    date: { type: Date, required: true, unique: true },
    car1: { type: Number, required: true },
    car2: { type: Number, required: true },
  });

  const autoModel = mongoose.model("auto", autoSchema);

  const find = async (date) => {
    let message;

    const auto = await autoModel.find({ date: date }).lean.exec();

    if (auto) {
      message = `Found auto with date: ${auto.date}`;
    } else {
      message = `Failed to find auto with date: ${date}`;
    }

    return { auto, message };
  };

  const findAll = async () => {
    const autoArray = await autoModel.find({}).lean.exec();

    const message = `Found all auto records`;

    return { autoArray, message };
  };

  const create = async (auto) => {
    await autoModel(auto).save();

    const message = `Successfully created auto with date: ${auto.date}`;

    return message;
  };

  const update = async (auto) => {
    await autoModel.where({ date: auto.date }).updateOne(auto, (err, result));

    const message = `Successfully updated auto record with date: ${auto.date}`;

    return message;
  };

  const remove = async (date) => {
    await autoModel.remove({ date: date });

    const message = `Successfully deleted auto record with date: ${date}`;

    return message;
  };

  return Object.freeze({
    find,
    findAll,
    create,
    update,
    remove,
  });
};

export default AutoCollection;
