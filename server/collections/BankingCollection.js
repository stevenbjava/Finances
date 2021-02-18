const BankingCollection = (mongoose, dateUtilities, logger) => {
  const Schema = mongoose.Schema;

  const bankingSchema = new Schema({
    date: { type: Date, required: true, unique: true },
    checking: { type: Number, required: true },
    savings: { type: Number, required: true },
    credit: { type: Number, required: true },
  });

  const bankingModel = mongoose.model("banking", bankingSchema);

  const find = (date) => {
    return (callback, value) => {
      bankingModel.findOne({ date: date }, (err, date) => {
        if (err) {
          logger.error(`Error: ${err}`);

          return callback(undefined, err);
        } else {
          if (date) {
            logger.debug(`Found banking with date: ${banking.date}`);
            return callback(banking, undefined);
          } else {
            const message = `Failed to find banking with date: ${date}`;
            logger.debug(message);
            return callback(undefined, message);
          }
        }
      });
    };
  };

  const findAll = () => {
    return (callback, value) => {
      bankingModel.where({}).find((err, bankingArray) => {
        if (err) {
          logger.error(`Error: ${err}`);
          return callback(undefined, err);
        } else {
          logger.debug(`Found all banking records`);

          if (value === undefined) {
            value = {};
          }

          value.bankingArray = bankingArray;

          return callback(value, undefined);
        }
      });
    };
  };

  const create = (banking) => {
    return (callback, value) => {
      bankingModel(banking).save((err) => {
        if (err) {
          const message = `Failed to create banking with date: ${banking.date}, error: ${err}`;
          logger.error(message);
          return callback(undefined, message);
        } else {
          const message = `Successfully created banking with date: ${banking.date}`;
          logger.debug(message);
          return callback(message, undefined);
        }
      });
    };
  };

  const update = (banking) => {
    return (callback, value) => {
      bankingModel
        .where({ date: banking.date })
        .updateOne(banking, (err, result) => {
          if (err) {
            const message = `Failed to update banking with date: ${banking.date}, error: ${err}`;
            logger.error(message);
            return callback(undefined, message);
          } else {
            const message = `Successfully updated banking with date: ${banking.date}`;
            logger.debug(message);
            return callback(message, undefined);
          }
        });
    };
  };

  const remove = (date) => {
    return (callback, value) => {
      bankingModel.remove({ date: date }, (err, result) => {
        if (err) {
          const message = `Failed to remove banking with date: ${date}, error: ${err}`;
          logger.error(message);
          return callback(undefined, err);
        } else {
          const message = `Successfully deleted banking with date: ${date}`;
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

export default BankingCollection;
