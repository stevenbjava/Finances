const TaxController = (userParams) => {
  const {
    taxRouter,
    taxCollection,
    authenticationUtilities,
    parseq,
  } = userParams;

  taxRouter.get("/find-tax", authenticationUtilities.verify, (req, res) => {
    res.type("application/json");

    const date = req.query.date;

    const find = taxCollection.find(date);

    parseq.sequence([find])((userRecord, err) => {
      if (err) {
        res.send(err);
      } else {
        res.send(userRecord);
      }
    });
  });

  taxRouter.get("/find-all-tax", authenticationUtilities.verify, (req, res) => {
    res.type("application/json");

    const findAll = taxCollection.findAll();

    parseq.sequence([findAll])((value, err) => {
      if (err) {
        res.send({
          isError: true,
          message: err,
          userArray: [],
        });
      } else {
        const userArray = value.taxArray;

        res.send({
          isError: false,
          taxArray: taxArray,
        });
      }
    });
  });

  taxRouter.post("/add-tax", authenticationUtilities.verify, (req, res) => {
    res.type("application/json");

    const date = req.body.date;
    const federalIncome = req.body.federalIncome;
    const stateIncome = req.body.stateIncome;
    const property = req.body.property;

    const create = taxCollection.create({
      date,
      federalIncome,
      stateIncome,
      property,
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

  taxRouter.put("/update-tax", authenticationUtilities.verify, (req, res) => {
    res.type("application/json");

    const date = req.body.date;
    const federalIncome = req.body.federalIncome;
    const stateIncome = req.body.stateIncome;
    const property = req.body.property;

    const update = taxCollection.update({
      date,
      federalIncome,
      stateIncome,
      property,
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

  taxRouter.delete(
    "/delete-tax",
    authenticationUtilities.verify,
    (req, res) => {
      res.type("application/json");

      const date = req.body.date;

      const remove = taxCollection.remove(date);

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

export default TaxController;
