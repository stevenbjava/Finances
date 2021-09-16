const UtilityController = (utilityParams) => {
  const {
    utilityRouter,
    utilityCollection,
    authenticationUtilities,
    logger,
  } = utilityParams;

  utilityRouter.get(
    "/find-utility",
    authenticationUtilities.verify,
    async (req, res) => {
      res.type("application/json");

      const date = req.query.date;

      try {
        const utility = await utilityCollection.find(date);

        res.send(utility);
      } catch (err) {
        res.send(err);
      }
    }
  );

  utilityRouter.get(
    "/find-all-utility",
    authenticationUtilities.verify,
    async (req, res) => {
      res.type("application/json");

      try {
        const { utilityArray, message } = await utilityCollection.findAll();

        logger.debug(message);

        res.send({
          isError: false,
          utilityArray: utilityArray,
        });
      } catch (err) {
        res.send({
          isError: true,
          message: err,
          utilityArray: [],
        });
      }
    }
  );

  utilityRouter.post(
    "/add-utility",
    authenticationUtilities.verify,
    async (req, res) => {
      res.type("application/json");

      const { date, gas, electric, water, phone } = req.body;

      try {
        const message = await utilityCollection.create({
          date,
          gas,
          electric,
          water,
          phone,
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

  utilityRouter.put(
    "/update-utility",
    authenticationUtilities.verify,
    async (req, res) => {
      res.type("application/json");

      const { date, gas, electric, water, phone } = req.body;

      try {
        const message = await utilityCollection.update({
          date,
          gas,
          electric,
          water,
          phone,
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

  utilityRouter.delete(
    "/delete-utility",
    authenticationUtilities.verify,
    async (req, res) => {
      res.type("application/json");

      const date = req.body.date;

      try {
        const message = await utilityCollection.remove(date);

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

export default UtilityController;
