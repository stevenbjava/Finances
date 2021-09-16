const UserController = (userParams) => {
  const {
    userRouter,
    userCollection,
    authenticationUtilities,
    logger,
  } = userParams;

  userRouter.post("/login", async (req, res) => {
    res.type("application/json");

    const { email, password } = req.body;

    console.log(`email: ${email}, password: ${password}`);

    try {
      const data = await userCollection.login({
        email,
        password,
      });

      const { user, message } = data;

      logger.debug(message);

      const token = authenticationUtilities.sign(email, user.status);

      res.status(200).send({
        isError: false,
        message: message,
        name: user.name,
        lastLogin: user.lastLogin,
        token: token,
      });
    } catch (err) {
      res.status(500).send({
        isError: true,
        message: JSON.stringify(err),
      });
    }

    //const passwordEncrypt = authenticationUtilities.passwordEncrypt;
  });

  userRouter.get(
    "/find-user",
    authenticationUtilities.verify,
    async (req, res) => {
      res.type("application/json");

      const email = req.query.email;

      try {
        const { user, message } = await userCollection.find(email);
        logger.debug(message);
        res.send(user);
      } catch (err) {
        res.send(err);
      }
    }
  );

  userRouter.get(
    "/find-all-users",
    authenticationUtilities.verify,
    async (req, res) => {
      res.type("application/json");

      try {
        const { userArray, message } = await userCollection.findAll();

        console.log(message);

        res.send({
          isError: false,
          userArray: userArray,
        });
      } catch (err) {
        res.send({
          isError: true,
          message: err,
          userArray: [],
        });
      }
    }
  );

  userRouter.post(
    "/add-user",
    authenticationUtilities.verify,
    async (req, res) => {
      res.type("application/json");

      const { email, password, name, status, isSender, lastLogin } = req.body;

      try {
        const message = await userCollection.create({
          email,
          password,
          name,
          status,
          isSender,
          lastLogin,
        });

        logger.debug(message);

        res.send({
          isError: false,
          message,
        });
      } catch (err) {
        res.send({
          isError: true,
          message: err,
        });
      }
    }
  );

  userRouter.put(
    "/update-user",
    authenticationUtilities.verify,
    async (req, res) => {
      res.type("application/json");

      const email = req.body.email;
      const password = req.body.password;
      const name = req.body.name;
      const status = req.body.status;
      const lastLogin = req.body.lastLogin;

      try {
        const message = await userCollection.update({
          email,
          password,
          name,
          status,
          lastLogin,
        });

        res.send({
          isError: false,
          message,
        });
      } catch (err) {
        res.send({
          isError: true,
          message,
        });
      }
    }
  );

  userRouter.delete(
    "/delete-user",
    authenticationUtilities.verify,
    async (req, res) => {
      res.type("application/json");

      const email = req.body.email;

      try {
        const message = await userCollection.remove(email);

        logger.debug(message);

        res.send({
          isError: false,
          message,
        });
      } catch (err) {
        res.send({
          isError: true,
          message: err,
        });
      }
    }
  );

  userRouter.get("/getlist", (req, res) => {
    res.json([
      { index: 1, value: "one" },
      { index: 2, value: "two" },
      { index: 3, value: "three" },
    ]);
  });
};

export default UserController;
