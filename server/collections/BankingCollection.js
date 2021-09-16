const BankingCollection = (mongoose, dateUtilities) => {
  const Schema = mongoose.Schema;

  const bankingSchema = new Schema({
    date: { type: Date, required: true, unique: true },
    checking: { type: Number, required: true },
    savings: { type: Number, required: true },
    credit: { type: Number, required: true },
  });

  const bankingModel = mongoose.model("banking", bankingSchema);

  const find = async (date) => {
    let message;

    const banking = await bankingModel.find({ date: date }).lean.exec();

    if (banking) {
      message = `Found banking with date: ${banking.date}`;
    } else {
      message = `Failed to find banking with date: ${date}`;
    }

    return { banking, message };
  };

  const findAll = async () => {
    const bankingArray = await bankingModel.find({}).lean.exec();

    const message = `Found all banking records`;

    return { bankingArray, message };
  };

  const create = async (banking) => {
    await bankingModel(banking).save();

    const message = `Successfully created banking with date: ${banking.date}`;

    return message;
  };

  const update = async (banking) => {
    await bankingModel
      .where({ date: banking.date })
      .updateOne(banking, (err, result));

    const message = `Successfully updated banking record with date: ${banking.date}`;

    return message;
  };

  const remove = async (date) => {
    await bankingModel.remove({ date: date });

    const message = `Successfully deleted banking record with date: ${date}`;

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

export default BankingCollection;
