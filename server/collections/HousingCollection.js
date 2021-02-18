const housingCollection = (mongoose, dateUtilities, logger) => {
  const Schema = mongoose.Schema;

  const housingSchema = new Schema({
    date: { type: Date, required: true, unique: true },
    mortgage: { type: Number, required: true },
    propertyTaxes: { type: Number, required: true },
  });

  const housingModel = mongoose.model("housing", housingSchema);

  const find = (date) => {
    return (callback, value) => {
      housingModel.findOne({ date: date }, (err, date) => {
        if (err) {
          logger.error(`Error: ${err}`);

          return callback(undefined, err);
        } else {
          if (date) {
            logger.debug(`Found housing with date: ${housing.date}`);
            return callback(housing, undefined);
          } else {
            const message = `Failed to find housing with date: ${date}`;
            logger.debug(message);
            return callback(undefined, message);
          }
        }
      });
    };
  };

  const findAll = () => {
    return (callback, value) => {
      housingModel.where({}).find((err, housingArray) => {
        if (err) {
          logger.error(`Error: ${err}`);
          return callback(undefined, err);
        } else {
          logger.debug(`Found all housing records`);

          if (value === undefined) {
            value = {};
          }

          value.housingArray = housingArray;

          return callback(value, undefined);
        }
      });
    };
  };

  const create = (housing) => {
    return (callback, value) => {
      housingModel(housing).save((err) => {
        if (err) {
          const message = `Failed to create housing with date: ${housing.date}, error: ${err}`;
          logger.error(message);
          return callback(undefined, message);
        } else {
          const message = `Successfully created housing with date: ${housing.date}`;
          logger.debug(message);
          return callback(message, undefined);
        }
      });
    };
  };

  const update = (housing) => {
    return (callback, value) => {
      housingModel
        .where({ date: housing.date })
        .updateOne(housing, (err, result) => {
          if (err) {
            const message = `Failed to update housing with date: ${housing.date}, error: ${err}`;
            logger.error(message);
            return callback(undefined, message);
          } else {
            const message = `Successfully updated housing with date: ${housing.date}`;
            logger.debug(message);
            return callback(message, undefined);
          }
        });
    };
  };

  const remove = (date) => {
    return (callback, value) => {
      housingModel.remove({ date: date }, (err, result) => {
        if (err) {
          const message = `Failed to remove housing with date: ${date}, error: ${err}`;
          logger.error(message);
          return callback(undefined, err);
        } else {
          const message = `Successfully deleted housing with date: ${date}`;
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

export default housingCollection;
