const FoodController = (foodParams) => {
  const {
    foodRouter,
    foodCollection,
    authenticationUtilities,
    parseq,
  } = foodParams;

  foodRouter.get("/find-food", authenticationUtilities.verify, (req, res) => {
    res.type("application/json");

    const date = req.query.date;

    const find = foodCollection.find(date);

    parseq.sequence([find])((FoodRecord, err) => {
      if (err) {
        res.send(err);
      } else {
        res.send(FoodRecord);
      }
    });
  });

  foodRouter.get(
    "/find-all-food",
    authenticationUtilities.verify,
    (req, res) => {
      res.type("application/json");

      const findAll = foodCollection.findAll();

      parseq.sequence([findAll])((value, err) => {
        if (err) {
          res.send({
            isError: true,
            message: err,
            foodArray: [],
          });
        } else {
          const foodArray = value.foodArray;

          res.send({
            isError: false,
            foodArray: foodArray,
          });
        }
      });
    }
  );

  foodRouter.post("/add-food", authenticationUtilities.verify, (req, res) => {
    res.type("application/json");

    const date = req.body.date;
    const groceries = req.body.groceries;
    const restaurant = req.body.restaurant;

    const create = foodCollection.create({
      date,
      groceries,
      restaurant,
    });

    parseq.sequence([create])((message, err) => {
      if (err) {
        res.send({
          isError: true,
          message: err,
        });
      } else {
        res.send({
          isError: false,
        });
      }
    });
  });

  foodRouter.put("/update-food", authenticationUtilities.verify, (req, res) => {
    res.type("application/json");

    const date = req.body.date;
    const groceries = req.body.groceries;
    const restaurant = req.body.restaurant;

    const update = foodCollection.update({
      date,
      groceries,
      restaurant,
    });

    parseq.sequence([update])((message, err) => {
      if (err) {
        res.send({
          isError: true,
          message: err,
        });
      } else {
        res.send({
          isError: false,
        });
      }
    });
  });

  foodRouter.delete(
    "/delete-food",
    authenticationUtilities.verify,
    (req, res) => {
      res.type("application/json");

      const date = req.body.date;

      const remove = foodCollection.remove(date);

      parseq.sequence([remove])((message, err) => {
        if (err) {
          res.send({
            isError: true,
            message: err,
          });
        } else {
          res.send({
            isError: false,
          });
        }
      });
    }
  );
};

export default FoodController;
