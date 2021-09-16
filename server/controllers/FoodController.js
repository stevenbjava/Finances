const FoodController = (foodParams) => {
  const {
    foodRouter,
    foodCollection,
    authenticationUtilities,
    logger,
  } = foodParams;

  foodRouter.get(
    "/find-food",
    authenticationUtilities.verify,
    async (req, res) => {
      res.type("application/json");

      const date = req.query.date;

      try {
        const food = await foodCollection.find(date);

        res.send(food);
      } catch (err) {
        res.send(err);
      }
    }
  );

  foodRouter.get(
    "/find-all-food",
    authenticationUtilities.verify,
    async (req, res) => {
      res.type("application/json");

      try {
        const { foodArray, message } = await foodCollection.findAll();

        logger.debug(message);

        res.send({
          isError: false,
          foodArray: foodArray,
        });
      } catch (err) {
        res.send({
          isError: true,
          message: err,
          foodArray: [],
        });
      }
    }
  );

  foodRouter.post(
    "/add-food",
    authenticationUtilities.verify,
    async (req, res) => {
      res.type("application/json");

      const { date, groceries, restaurant } = req.body;

      try {
        const message = await foodCollection.create({
          date,
          groceries,
          restaurant,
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

  foodRouter.put(
    "/update-food",
    authenticationUtilities.verify,
    async (req, res) => {
      res.type("application/json");

      const { date, groceries, restaurant } = req.body;

      try {
        const message = await foodCollection.update({
          date,
          groceries,
          restaurant,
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

  foodRouter.delete(
    "/delete-food",
    authenticationUtilities.verify,
    async (req, res) => {
      res.type("application/json");

      const date = req.body.date;

      try {
        const message = await foodCollection.remove(date);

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

export default FoodController;
