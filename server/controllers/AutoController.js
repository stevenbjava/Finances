const AutoController = (autoParams) => {
  const {
    autoRouter,
    autoCollection,
    authenticationUtilities,
    logger,
  } = autoParams;

  autoRouter.get(
    "/find-auto",
    authenticationUtilities.verify,
    async (req, res) => {
      res.type("application/json");

      const date = req.query.date;

      try {
        const auto = await autoCollection.find(date);

        res.send(auto);
      } catch (err) {
        res.send(err);
      }
    }
  );

  autoRouter.get(
    "/find-all-auto",
    authenticationUtilities.verify,
    async (req, res) => {
      res.type("application/json");

      try {
        const { autoArray, message } = await autoCollection.findAll();

        logger.debug(message);

        res.send({
          isError: false,
          autoArray: autoArray,
        });
      } catch (err) {
        res.send({
          isError: true,
          message: err,
          autoArray: [],
        });
      }
    }
  );

  autoRouter.post(
    "/add-auto",
    authenticationUtilities.verify,
    async (req, res) => {
      res.type("application/json");

      const { date, auto1, auto2 } = req.body;

      try {
        const message = await autoCollection.create({
          date,
          auto1,
          auto2,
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

  autoRouter.put(
    "/update-auto",
    authenticationUtilities.verify,
    async (req, res) => {
      res.type("application/json");

      const date = req.body.date;
      const auto1 = req.body.auto1;
      const auto2 = req.body.auto2;

      try {
        const message = await autoCollection.update({
          date,
          auto1,
          auto2,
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

  autoRouter.delete(
    "/delete-auto",
    authenticationUtilities.verify,
    async (req, res) => {
      res.type("application/json");

      const date = req.body.date;

      try {
        const message = await autoCollection.remove(date);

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

export default AutoController;
