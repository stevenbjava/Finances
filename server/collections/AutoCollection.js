const AutoCollection = (mongoose, dateUtilities, logger) => {
  const Schema = mongoose.Schema;

  const autoSchema = new Schema({
    date: { type: Date, required: true, unique: true },
    car1: { type: Number, required: true },
    car2: { type: Number, required: true },
  });

  const autoModel = mongoose.model("auto", autoSchema);

  const find = (date) => {
    return (callback, value) => {
      autoModel.findOne({ date: date }, (err, date) => {
        if (err) {
          logger.error(`Error: ${err}`);

          return callback(undefined, err);
        } else {
          if (date) {
            logger.debug(`Found auto with date: ${auto.date}`);
            return callback(auto, undefined);
          } else {
            const message = `Failed to find auto with date: ${date}`;
            logger.debug(message);
            return callback(undefined, message);
          }
        }
      });
    };
  };

  const findAll = () => {
    return (callback, value) => {
      autoModel.where({}).find((err, autoArray) => {
        if (err) {
          logger.error(`Error: ${err}`);
          return callback(undefined, err);
        } else {
          logger.debug(`Found all auto records`);

          if (value === undefined) {
            value = {};
          }

          value.autoArray = autoArray;

          return callback(value, undefined);
        }
      });
    };
  };

  const create = (auto) => {
    return (callback, value) => {
      autoModel(auto).save((err) => {
        if (err) {
          const message = `Failed to create auto with date: ${auto.date}, error: ${err}`;
          logger.error(message);
          return callback(undefined, message);
        } else {
          const message = `Successfully created auto with date: ${auto.date}`;
          logger.debug(message);
          return callback(message, undefined);
        }
      });
    };
  };

  const update = (auto) => {
    return (callback, value) => {
      autoModel.where({ date: auto.date }).updateOne(auto, (err, result) => {
        if (err) {
          const message = `Failed to update auto with date: ${auto.date}, error: ${err}`;
          logger.error(message);
          return callback(undefined, message);
        } else {
          const message = `Successfully updated auto with date: ${auto.date}`;
          logger.debug(message);
          return callback(message, undefined);
        }
      });
    };
  };

  const remove = (date) => {
    return (callback, value) => {
      autoModel.remove({ date: date }, (err, result) => {
        if (err) {
          const message = `Failed to remove auto with date: ${date}, error: ${err}`;
          logger.error(message);
          return callback(undefined, err);
        } else {
          const message = `Successfully deleted auto with date: ${date}`;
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

export default AutoCollection;
