const HousingController = (housingParams) => {
  const {
    housingRouter,
    housingCollection,
    authenticationUtilities,
    parseq,
  } = housingParams;

  housingRouter.get(
    "/find-housing",
    authenticationUtilities.verify,
    (req, res) => {
      res.type("application/json");

      const date = req.query.date;

      const find = housingCollection.find(date);

      parseq.sequence([find])((HousingRecord, err) => {
        if (err) {
          res.send(err);
        } else {
          res.send(HousingRecord);
        }
      });
    }
  );

  housingRouter.get(
    "/find-all-housing",
    authenticationUtilities.verify,
    (req, res) => {
      res.type("application/json");

      const findAll = housingCollection.findAll();

      parseq.sequence([findAll])((value, err) => {
        if (err) {
          res.send({
            isError: true,
            message: err,
            housingArray: [],
          });
        } else {
          const HousingArray = value.housingArray;

          res.send({
            isError: false,
            HousingArray: HousingArray,
          });
        }
      });
    }
  );

  housingRouter.post(
    "/add-housing",
    authenticationUtilities.verify,
    (req, res) => {
      res.type("application/json");

      const date = req.body.date;
      const mortgage = req.body.mortgage;
      const rent = req.body.rent;
      const propertyTax = req.body.propertyTax;

      const create = housingCollection.create({
        date,
        mortgage,
        rent,
        propertyTax,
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

  housingRouter.put(
    "/update-housing",
    authenticationUtilities.verify,
    (req, res) => {
      res.type("application/json");

      const date = req.body.date;
      const mortgage = req.body.mortgage;
      const rent = req.body.rent;
      const propertyTax = req.body.propertyTax;

      const update = housingCollection.update({
        date,
        mortgage,
        rent,
        propertyTax,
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

  housingRouter.delete(
    "/delete-housing",
    authenticationUtilities.verify,
    (req, res) => {
      res.type("application/json");

      const date = req.body.date;

      const remove = housingCollection.remove(date);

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

export default HousingController;
