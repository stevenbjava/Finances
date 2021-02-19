const AutoController = (autoParams) => {
  const {
    autoRouter,
    autoCollection,
    authenticationUtilities,
    parseq,
  } = autoParams;

  autoRouter.get("/find-auto", authenticationUtilities.verify, (req, res) => {
    res.type("application/json");

    const date = req.query.date;

    const find = autoCollection.find(date);

    parseq.sequence([find])((autoRecord, err) => {
      if (err) {
        res.send(err);
      } else {
        res.send(autoRecord);
      }
    });
  });

  autoRouter.get(
    "/find-all-auto",
    authenticationUtilities.verify,
    (req, res) => {
      res.type("application/json");

      const findAll = autoCollection.findAll();

      parseq.sequence([findAll])((value, err) => {
        if (err) {
          res.send({
            isError: true,
            message: err,
            autoArray: [],
          });
        } else {
          const autoArray = value.autoArray;

          res.send({
            isError: false,
            autoArray: autoArray,
          });
        }
      });
    }
  );

  autoRouter.post("/add-auto", authenticationUtilities.verify, (req, res) => {
    res.type("application/json");

    const date = req.body.date;
    const auto1 = req.body.auto1;
    const auto2 = req.body.auto2;

    const create = autoCollection.create({
      date,
      auto1,
      auto2,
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

  autoRouter.put("/update-auto", authenticationUtilities.verify, (req, res) => {
    res.type("application/json");

    const date = req.body.date;
    const auto1 = req.body.auto1;
    const auto2 = req.body.auto2;

    const update = autoCollection.update({
      date,
      auto1,
      auto2,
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

  autoRouter.delete(
    "/delete-auto",
    authenticationUtilities.verify,
    (req, res) => {
      res.type("application/json");

      const date = req.body.date;

      const remove = autoCollection.remove(date);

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

export default AutoController;
