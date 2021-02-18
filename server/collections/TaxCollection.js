const taxCollection = (mongoose, dateUtilities, logger) => {
  const Schema = mongoose.Schema;

  const taxSchema = new Schema({
    date: { type: Date, required: true, unique: true },
    income: { type: Number, required: true },
    federalIncomeTax: { type: Number, required: true },
    stateIncomeTax: { type: Number, required: true },
    propertyTax: { type: Number, required: true },
  });

  const taxModel = mongoose.model("tax", taxSchema);

  const find = (date) => {
    return (callback, value) => {
      taxModel.findOne({ date: date }, (err, date) => {
        if (err) {
          logger.error(`Error: ${err}`);

          return callback(undefined, err);
        } else {
          if (date) {
            logger.debug(`Found tax with date: ${tax.date}`);
            return callback(tax, undefined);
          } else {
            const message = `Failed to find tax with date: ${date}`;
            logger.debug(message);
            return callback(undefined, message);
          }
        }
      });
    };
  };

  const findAll = () => {
    return (callback, value) => {
      taxModel.where({}).find((err, taxArray) => {
        if (err) {
          logger.error(`Error: ${err}`);
          return callback(undefined, err);
        } else {
          logger.debug(`Found all tax records`);

          if (value === undefined) {
            value = {};
          }

          value.taxArray = taxArray;

          return callback(value, undefined);
        }
      });
    };
  };

  const create = (tax) => {
    return (callback, value) => {
      taxModel(tax).save((err) => {
        if (err) {
          const message = `Failed to create tax with date: ${tax.date}, error: ${err}`;
          logger.error(message);
          return callback(undefined, message);
        } else {
          const message = `Successfully created tax with date: ${tax.date}`;
          logger.debug(message);
          return callback(message, undefined);
        }
      });
    };
  };

  const update = (tax) => {
    return (callback, value) => {
      taxModel.where({ date: tax.date }).updateOne(tax, (err, result) => {
        if (err) {
          const message = `Failed to update tax with date: ${tax.date}, error: ${err}`;
          logger.error(message);
          return callback(undefined, message);
        } else {
          const message = `Successfully updated tax with date: ${tax.date}`;
          logger.debug(message);
          return callback(message, undefined);
        }
      });
    };
  };

  const remove = (date) => {
    return (callback, value) => {
      taxModel.remove({ date: date }, (err, result) => {
        if (err) {
          const message = `Failed to remove tax with date: ${date}, error: ${err}`;
          logger.error(message);
          return callback(undefined, err);
        } else {
          const message = `Successfully deleted tax with date: ${date}`;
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

export default taxCollection;
