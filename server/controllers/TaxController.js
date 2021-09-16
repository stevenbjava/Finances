const TaxController = (taxParams) => {
  const {
    taxRouter,
    taxCollection,
    authenticationUtilities,
    logger,
  } = taxParams;

  taxRouter.get(
    "/find-tax",
    authenticationUtilities.verify,
    async (req, res) => {
      res.type("application/json");

      const date = req.query.date;

      try {
        const tax = await taxCollection.find(date);

        res.send(tax);
      } catch (err) {
        res.send(err);
      }
    }
  );

  taxRouter.get(
    "/find-all-tax",
    authenticationUtilities.verify,
    async (req, res) => {
      res.type("application/json");

      try {
        const { taxArray, message } = await taxCollection.findAll();

        logger.debug(message);

        res.send({
          isError: false,
          taxArray: taxArray,
        });
      } catch (err) {
        res.send({
          isError: true,
          message: err,
          taxArray: [],
        });
      }
    }
  );

  taxRouter.post(
    "/add-tax",
    authenticationUtilities.verify,
    async (req, res) => {
      res.type("application/json");

      const { date, federalIncome, stateIncome, property } = req.body;

      try {
        const message = await taxCollection.create({
          date,
          federalIncome,
          stateIncome,
          property,
        });

        logger.debug(message);

        res.send({
          isError: false,
        });
      } catch (err) {
        res.send({
          isError: true,
          message: err,
        });
      }
    }
  );

  taxRouter.put(
    "/update-tax",
    authenticationUtilities.verify,
    async (req, res) => {
      res.type("application/json");

      const { date, federalIncome, stateIncome, property } = req.body;

      try {
        const message = await taxCollection.update({
          date,
          federalIncome,
          stateIncome,
          property,
        });

        logger.debug(message);

        res.send({
          isError: false,
        });
      } catch (err) {
        res.send({
          isError: true,
          message: err,
        });
      }
    }
  );

  taxRouter.delete(
    "/delete-tax",
    authenticationUtilities.verify,
    async (req, res) => {
      res.type("application/json");

      const date = req.body.date;

      try {
        const message = await taxCollection.remove(date);

        logger.debug(message);

        res.send({
          isError: false,
        });
      } catch (err) {
        res.send({
          isError: true,
          message: err,
        });
      }
    }
  );
};

export default TaxController;
