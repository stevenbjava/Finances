const utilityCollection = (mongoose, dateUtilities) => {
  const Schema = mongoose.Schema;

  const utilitySchema = new Schema({
    date: { type: Date, required: true, unique: true },
    gas: { type: Number, required: true },
    electric: { type: Number, required: true },
    water: { type: Number, required: true },
    phone: { type: Number, required: true },
  });

  const utilityModel = mongoose.model("utility", utilitySchema);

  const find = async (date) => {
    let message;

    const utility = await utilityModel.find({ date: date }).lean.exec();

    if (utility) {
      message = `Found utility with date: ${utility.date}`;
    } else {
      message = `Failed to find utility with date: ${date}`;
    }

    return { utility, message };
  };

  const findAll = async () => {
    const utilityArray = await utilityModel.find({}).lean.exec();

    const message = `Found all utility records`;

    return { utilityArray, message };
  };

  const create = async (utility) => {
    await utilityModel(utility).save();

    const message = `Successfully created utility with date: ${utility.date}`;

    return message;
  };

  const update = async (utility) => {
    await utilityModel
      .where({ date: utility.date })
      .updateOne(utility, (err, result));

    const message = `Successfully updated utility record with date: ${utility.date}`;

    return message;
  };

  const remove = async (date) => {
    await utilityModel.remove({ date: date });

    const message = `Successfully deleted utility record with date: ${date}`;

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

export default utilityCollection;
