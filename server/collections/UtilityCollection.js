const utilityCollection = (mongoose, dateUtilities, logger) => {
  const Schema = mongoose.Schema;

  const utilitySchema = new Schema({
    date: { type: Date, required: true, unique: true },
    gas: { type: Number, required: true },
    electric: { type: Number, required: true },
    water: { type: Number, required: true },
    phone: { type: Number, required: true },
  });

  const utilityModel = mongoose.model("utility", utilitySchema);

  const updateLastLogin = (utility, callback) => {
    utility.lastLogin = dateUtilities.getTodaysDateTime();

    utilityModel
      .where({ date: utility.date })
      .updateOne(utility, (err, result) => {
        if (err) {
          const message = `Failed to update utility with date: ${utility.date}, error: ${err}`;
          logger.error(message);
          return callback(undefined, message);
        } else {
          const message = `Successfully updated utility with date: ${utility.date}`;
          logger.debug(message);
          return callback(utility, undefined);
        }
      });
  };

  const find = (date) => {
    return (callback, value) => {
      utilityModel.findOne({ date: date }, (err, date) => {
        if (err) {
          logger.error(`Error: ${err}`);

          return callback(undefined, err);
        } else {
          if (date) {
            logger.debug(`Found utility with date: ${utility.date}`);
            return callback(utility, undefined);
          } else {
            const message = `Failed to find utility with date: ${date}`;
            logger.debug(message);
            return callback(undefined, message);
          }
        }
      });
    };
  };

  const findAll = () => {
    return (callback, value) => {
      utilityModel.where({}).find((err, utilityArray) => {
        if (err) {
          logger.error(`Error: ${err}`);
          return callback(undefined, err);
        } else {
          logger.debug(`Found all utilities`);

          if (value === undefined) {
            value = {};
          }

          value.utilityArray = utilityArray;

          return callback(value, undefined);
        }
      });
    };
  };

  const create = (utility) => {
    return (callback, value) => {
      utilityModel(utility).save((err) => {
        if (err) {
          const message = `Failed to create utility with date: ${utility.date}, error: ${err}`;
          logger.error(message);
          return callback(undefined, message);
        } else {
          const message = `Successfully created utility with date: ${utility.date}`;
          logger.debug(message);
          return callback(message, undefined);
        }
      });
    };
  };

  const update = (utility) => {
    return (callback, value) => {
      utilityModel
        .where({ date: utility.date })
        .updateOne(utility, (err, result) => {
          if (err) {
            const message = `Failed to update utility with date: ${utility.date}, error: ${err}`;
            logger.error(message);
            return callback(undefined, message);
          } else {
            const message = `Successfully updated utility with date: ${utility.date}`;
            logger.debug(message);
            return callback(message, undefined);
          }
        });
    };
  };

  const remove = (date) => {
    return (callback, value) => {
      utilityModel.remove({ date: date }, (err, result) => {
        if (err) {
          const message = `Failed to remove utility with date: ${date}, error: ${err}`;
          logger.error(message);
          return callback(undefined, err);
        } else {
          const message = `Successfully deleted utility with date: ${date}`;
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

export default utilityCollection;
