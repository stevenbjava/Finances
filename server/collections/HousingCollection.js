const housingCollection = (mongoose, dateUtilities) => {
  const Schema = mongoose.Schema;

  const housingSchema = new Schema({
    date: { type: Date, required: true, unique: true },
    mortgage: { type: Number, required: true },
    propertyTaxes: { type: Number, required: true },
  });

  const housingModel = mongoose.model("housing", housingSchema);

  const find = async (date) => {
    let message;

    const housing = await housingModel.find({ date: date }).lean.exec();

    if (housing) {
      message = `Found housing with date: ${housing.date}`;
    } else {
      message = `Failed to find housing with date: ${date}`;
    }

    return { housing, message };
  };

  const findAll = async () => {
    const housingArray = await housingModel.find({}).lean.exec();

    const message = `Found all housing records`;

    return { housingArray, message };
  };

  const create = async (housing) => {
    await housingModel(housing).save();

    const message = `Successfully created housing with date: ${housing.date}`;

    return message;
  };

  const update = async (housing) => {
    await housingModel
      .where({ date: housing.date })
      .updateOne(housing, (err, result));

    const message = `Successfully updated housing record with date: ${housing.date}`;

    return message;
  };

  const remove = async (date) => {
    await housingModel.remove({ date: date });

    const message = `Successfully deleted housing record with date: ${date}`;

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

export default housingCollection;
