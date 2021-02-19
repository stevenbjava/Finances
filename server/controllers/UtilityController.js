const UtilityController = (utilityParams) => {
  const {
    utilityRouter,
    utilityCollection,
    authenticationUtilities,
    parseq,
  } = utilityParams;

  utilityRouter.get(
    "/find-utility",
    authenticationUtilities.verify,
    (req, res) => {
      res.type("application/json");

      const email = req.query.email;

      const find = utilityCollection.find(email);

      parseq.sequence([find])((utilityRecord, err) => {
        if (err) {
          res.send(err);
        } else {
          res.send(utilityRecord);
        }
      });
    }
  );

  utilityRouter.get(
    "/find-all-utilities",
    authenticationUtilities.verify,
    (req, res) => {
      res.type("application/json");

      const findAll = utilityCollection.findAll();

      parseq.sequence([findAll])((value, err) => {
        if (err) {
          res.send({
            isError: true,
            message: err,
            utilityArray: [],
          });
        } else {
          const utilityArray = value.utilityArray;

          res.send({
            isError: false,
            utilityArray: utilityArray,
          });
        }
      });
    }
  );

  utilityRouter.post(
    "/add-utility",
    authenticationUtilities.verify,
    (req, res) => {
      res.type("application/json");

      const email = req.body.email;
      const password = req.body.password;
      const name = req.body.name;
      const status = req.body.status;
      const isSender = req.body.isSender;
      const lastLogin = req.body.lastLogin;

      const create = utilityCollection.create({
        email,
        password,
        name,
        status,
        isSender,
        lastLogin,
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

  utilityRouter.put(
    "/update-utility",
    authenticationUtilities.verify,
    (req, res) => {
      res.type("application/json");

      const email = req.body.email;
      const password = req.body.password;
      const name = req.body.name;
      const status = req.body.status;
      const lastLogin = req.body.lastLogin;

      const update = utilityCollection.update({
        email,
        password,
        name,
        status,
        lastLogin,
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

  utilityRouter.delete(
    "/delete-utility",
    authenticationUtilities.verify,
    (req, res) => {
      res.type("application/json");

      const email = req.body.email;

      const remove = utilityCollection.remove(email);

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

export default UtilityController;
