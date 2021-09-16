import axios from "axios";
import Authorization from "../utilities/Authorization";

/*
POST   Create
GET    Read
PUT    Update
DELETE Delete
 */
const UserService = () => {
  const authorization = Authorization();

  const login = async (data) => {
    const options = {
      method: "post",
      header: {
        "Content-Type": "application/json",
      },
      url: "http://localhost:3000/login",
      data: {
        email: data.email,
        password: data.password,
      },
    };

    try {
      const response = await axios(options);
      const { name, lastLogin, message, isError, token } = response.data;

      if (isError) {
        throw message;
      } else {
        document.cookie = `authToken = ${token}`;

        return {
          name,
          lastLogin,
        };
      }
    } catch (err) {
      throw err;
    }
  };

  const findAllUsers = async () => {
    const authToken = authorization.getCookie("authToken");

    const options = {
      method: "get",
      headers: {
        "Content-Type": "application/json",
        authorization: `bearer ${authToken}`,
      },
      url: "find-all-users",
    };

    try {
      const response = await axios(options);

      const { isError, message, userArray } = response.data;

      if (isError) {
        throw message;
      } else {
        return userArray;
      }
    } catch (err) {
      throw err;
    }
  };

  const addUser = async (user) => {
    const authToken = authorization.getCookie("authToken");

    if (!user.status) {
      user.status = "active";
    }

    const options = {
      method: "post",
      headers: {
        "Content-Type": "application/json",
        authorization: `bearer ${authToken}`,
      },
      url: "add-user",
      data: {
        // Data sent to server
        name: user.name,
        email: user.email,
        password: user.password,
        status: user.status,
        lastLogin: user.lastLogin,
      },
    };

    try {
      const response = await axios(options);

      const { isError, message } = response.data;

      if (isError) {
        throw message;
      } else {
        return;
      }
    } catch (err) {
      throw err;
    }
  };

  const updateUser = async (user) => {
    const authToken = authorization.getCookie("authToken");

    const options = {
      method: "put",
      headers: {
        "Content-Type": "application/json",
        authorization: `bearer ${authToken}`,
      },
      url: "update-user",
      data: {
        // Data sent to server
        name: user.name,
        email: user.email,
        password: user.password,
        status: user.status,
        lastLogin: user.lastLogin,
      },
    };
    try {
      const response = await axios(options);

      const { isError, message } = response.data;

      if (isError) {
        throw message;
      } else {
        return;
      }
    } catch (err) {
      throw err;
    }
  };

  const deleteUser = async (user) => {
    const authToken = authorization.getCookie("authToken");

    const options = {
      method: "delete",
      headers: {
        "Content-Type": "application/json",
        authorization: `bearer ${authToken}`,
      },
      url: "delete-user",
      data: {
        // Data sent to server
        email: user.email,
      },
    };

    try {
      const response = await axios(options);

      const { isError, message } = response.data;

      if (isError) {
        throw message;
      } else {
        return;
      }
    } catch (err) {
      throw err;
    }
  };

  return Object.freeze({
    login,
    findAllUsers,
    addUser,
    updateUser,
    deleteUser,
  });
};

export default UserService;
