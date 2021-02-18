const foodCollection = (mongoose, dateUtilities, logger) => {
  const Schema = mongoose.Schema;

  const foodSchema = new Schema({
    date: { type: Date, required: true, unique: true },
    groceries: { type: Number, required: true },
    restaurants: { type: Number, required: true },
  });

  const foodModel = mongoose.model("food", foodSchema);

  const find = (date) => {
    return (callback, value) => {
      foodModel.findOne({ date: date }, (err, date) => {
        if (err) {
          logger.error(`Error: ${err}`);

          return callback(undefined, err);
        } else {
          if (date) {
            logger.debug(`Found food with date: ${food.date}`);
            return callback(food, undefined);
          } else {
            const message = `Failed to find food with date: ${date}`;
            logger.debug(message);
            return callback(undefined, message);
          }
        }
      });
    };
  };

  const findAll = () => {
    return (callback, value) => {
      foodModel.where({}).find((err, foodArray) => {
        if (err) {
          logger.error(`Error: ${err}`);
          return callback(undefined, err);
        } else {
          logger.debug(`Found all food records`);

          if (value === undefined) {
            value = {};
          }

          value.foodArray = foodArray;

          return callback(value, undefined);
        }
      });
    };
  };

  const create = (food) => {
    return (callback, value) => {
      foodModel(food).save((err) => {
        if (err) {
          const message = `Failed to create food with date: ${food.date}, error: ${err}`;
          logger.error(message);
          return callback(undefined, message);
        } else {
          const message = `Successfully created food with date: ${food.date}`;
          logger.debug(message);
          return callback(message, undefined);
        }
      });
    };
  };

  const update = (food) => {
    return (callback, value) => {
      foodModel.where({ date: food.date }).updateOne(food, (err, result) => {
        if (err) {
          const message = `Failed to update food with date: ${food.date}, error: ${err}`;
          logger.error(message);
          return callback(undefined, message);
        } else {
          const message = `Successfully updated food with date: ${food.date}`;
          logger.debug(message);
          return callback(message, undefined);
        }
      });
    };
  };

  const remove = (date) => {
    return (callback, value) => {
      foodModel.remove({ date: date }, (err, result) => {
        if (err) {
          const message = `Failed to remove food with date: ${date}, error: ${err}`;
          logger.error(message);
          return callback(undefined, err);
        } else {
          const message = `Successfully deleted food with date: ${date}`;
          logger.debug(message);
          return callback(message, undefined);
        }
      });
    };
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
