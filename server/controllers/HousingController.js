const HousingController = (housingParams) => {
  const {
    housingRouter,
    housingCollection,
    authenticationUtilities,
    logger,
  } = housingParams;

  housingRouter.get(
    "/find-housing",
    authenticationUtilities.verify,
    async (req, res) => {
      res.type("application/json");

      const date = req.query.date;

      try {
        const housing = await housingCollection.find(date);

        res.send(housing);
      } catch (err) {
        res.send(err);
      }
    }
  );

  housingRouter.get(
    "/find-all-housing",
    authenticationUtilities.verify,
    async (req, res) => {
      res.type("application/json");

      try {
        const { housingArray, message } = await housingCollection.findAll();

        logger.debug(message);

        res.send({
          isError: false,
          housingArray: housingArray,
        });
      } catch (err) {
        res.send({
          isError: true,
          message: err,
          housingArray: [],
        });
      }
    }
  );

  housingRouter.post(
    "/add-housing",
    authenticationUtilities.verify,
    async (req, res) => {
      res.type("application/json");

      const { date, mortgage, rent, propertyTax } = req.body;

      try {
        const message = await housingCollection.create({
          date,
          mortgage,
          rent,
          propertyTax,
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

  housingRouter.put(
    "/update-housing",
    authenticationUtilities.verify,
    async (req, res) => {
      res.type("application/json");

      const { date, mortgage, rent, propertyTax } = req.body;

      try {
        const message = await housingCollection.update({
          date,
          mortgage,
          rent,
          propertyTax,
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

  housingRouter.delete(
    "/delete-housing",
    authenticationUtilities.verify,
    async (req, res) => {
      res.type("application/json");

      const date = req.body.date;

      try {
        const message = await housingCollection.remove(date);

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

export default HousingController;
