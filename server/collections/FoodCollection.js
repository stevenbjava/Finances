const foodCollection = (mongoose, dateUtilities) => {
  const Schema = mongoose.Schema;

  const foodSchema = new Schema({
    date: { type: Date, required: true, unique: true },
    groceries: { type: Number, required: true },
    restaurants: { type: Number, required: true },
  });

  const foodModel = mongoose.model("food", foodSchema);

  const find = async (date) => {
    let message;

    const food = await foodModel.find({ date: date }).lean.exec();

    if (food) {
      message = `Found food with date: ${food.date}`;
    } else {
      message = `Failed to find food with date: ${date}`;
    }

    return { food, message };
  };

  const findAll = async () => {
    const foodArray = await foodModel.find({}).lean.exec();

    const message = `Found all food records`;

    return { foodArray, message };
  };

  const create = async (food) => {
    await foodModel(food).save();

    const message = `Successfully created food with date: ${food.date}`;

    return message;
  };

  const update = async (food) => {
    await foodModel.where({ date: food.date }).updateOne(food, (err, result));

    const message = `Successfully updated food record with date: ${food.date}`;

    return message;
  };

  const remove = async (date) => {
    await foodModel.remove({ date: date });

    const message = `Successfully deleted food record with date: ${date}`;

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

export default foodCollection;
