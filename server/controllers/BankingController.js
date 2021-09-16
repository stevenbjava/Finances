const BankingController = (bankingParams) => {
  const {
    bankingRouter,
    bankingCollection,
    authenticationUtilities,
    logger,
  } = bankingParams;

  bankingRouter.get(
    "/find-banking",
    authenticationUtilities.verify,
    async (req, res) => {
      res.type("application/json");

      const date = req.query.date;

      try {
        const banking = await bankingCollection.find(date);

        res.send(banking);
      } catch (err) {
        res.send(err);
      }
    }
  );

  bankingRouter.get(
    "/find-all-banking",
    authenticationUtilities.verify,
    async (req, res) => {
      res.type("application/json");

      try {
        const { bankingArray, message } = await bankingCollection.findAll();

        logger.debug(message);

        res.send({
          isError: false,
          bankingArray: bankingArray,
        });
      } catch (err) {
        res.send({
          isError: true,
          message: err,
          bankingArray: [],
        });
      }
    }
  );

  bankingRouter.post(
    "/add-banking",
    authenticationUtilities.verify,
    async (req, res) => {
      res.type("application/json");

      const { date, savings, checking, credit } = req.body;

      try {
        const message = await bankingCollection.create({
          date,
          savings,
          checking,
          credit,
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

  bankingRouter.put(
    "/update-banking",
    authenticationUtilities.verify,
    async (req, res) => {
      res.type("application/json");

      const { date, savings, checking, credit } = req.body;

      try {
        const message = await bankingCollection.update({
          date,
          savings,
          checking,
          credit,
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

  bankingRouter.delete(
    "/delete-banking",
    authenticationUtilities.verify,
    async (req, res) => {
      res.type("application/json");

      const date = req.body.date;

      try {
        const message = await bankingCollection.remove(date);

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

export default BankingController;
