const BankingController = (bankingParams) => {
  const {
    bankingRouter,
    bankingCollection,
    authenticationUtilities,
    parseq,
  } = bankingParams;

  bankingRouter.get(
    "/find-banking",
    authenticationUtilities.verify,
    (req, res) => {
      res.type("application/json");

      const date = req.query.date;

      const find = bankingCollection.find(date);

      parseq.sequence([find])((bankingRecord, err) => {
        if (err) {
          res.send(err);
        } else {
          res.send(bankingRecord);
        }
      });
    }
  );

  bankingRouter.get(
    "/find-all-banking",
    authenticationUtilities.verify,
    (req, res) => {
      res.type("application/json");

      const findAll = bankingCollection.findAll();

      parseq.sequence([findAll])((value, err) => {
        if (err) {
          res.send({
            isError: true,
            message: err,
            bankingArray: [],
          });
        } else {
          const bankingArray = value.bankingArray;

          res.send({
            isError: false,
            bankingArray: bankingArray,
          });
        }
      });
    }
  );

  bankingRouter.post(
    "/add-banking",
    authenticationUtilities.verify,
    (req, res) => {
      res.type("application/json");

      const date = req.body.date;
      const savings = req.body.savings;
      const checking = req.body.checking;
      const credit = req.body.credit;

      const create = bankingCollection.create({
        date,
        savings,
        checking,
        credit,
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
    }
  );

  bankingRouter.put(
    "/update-banking",
    authenticationUtilities.verify,
    (req, res) => {
      res.type("application/json");

      const date = req.body.date;
      const savings = req.body.savings;
      const checking = req.body.checking;
      const credit = req.body.credit;

      const update = bankingCollection.update({
        date,
        savings,
        checking,
        credit,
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
    }
  );

  bankingRouter.delete(
    "/delete-banking",
    authenticationUtilities.verify,
    (req, res) => {
      res.type("application/json");

      const date = req.body.date;

      const remove = bankingCollection.remove(date);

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

export default BankingController;
