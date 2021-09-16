const taxCollection = (mongoose, dateUtilities) => {
  const Schema = mongoose.Schema;

  const taxSchema = new Schema({
    date: { type: Date, required: true, unique: true },
    income: { type: Number, required: true },
    federalIncomeTax: { type: Number, required: true },
    stateIncomeTax: { type: Number, required: true },
    propertyTax: { type: Number, required: true },
  });

  const taxModel = mongoose.model("tax", taxSchema);

  const find = async (date) => {
    let message;

    const tax = await taxModel.find({ date: date }).lean.exec();

    if (tax) {
      message = `Found tax with date: ${tax.date}`;
    } else {
      message = `Failed to find tax with date: ${date}`;
    }

    return { tax, message };
  };

  const findAll = async () => {
    const taxArray = await taxModel.find({}).lean.exec();

    const message = `Found all tax records`;

    return { taxArray, message };
  };

  const create = async (tax) => {
    await taxModel(tax).save();

    const message = `Successfully created tax with date: ${tax.date}`;

    return message;
  };

  const update = async (tax) => {
    await taxModel.where({ date: tax.date }).updateOne(tax, (err, result));

    const message = `Successfully updated tax record with date: ${tax.date}`;

    return message;
  };

  const remove = async (date) => {
    await taxModel.remove({ date: date });

    const message = `Successfully deleted tax record with date: ${date}`;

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

export default taxCollection;
