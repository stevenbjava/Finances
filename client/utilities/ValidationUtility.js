const ValidationUtility = () => {
  const validateUser = user => {
    if (!user.email.match(/\w+@\w+\.(com|net|org)/)) {
      return `Email:  ${user.email} is not valid.`;
    }

    if (user.password.length < 8) {
      return `Password: ${user.password} is not valid. Password must be at least 8 characters in length.`;
    }

    if (user.name.length < 3) {
      return `Name: ${user.name} is not valid.  Name must be be at least 3 characters in length.`;
    }

    return;
  };

  const getCookie = name => {
    let cookieArray = document.cookie.split(";");

    for (let i = 0; i < cookieArray.length; i += 1) {
      let cookiePair = cookieArray[i].split("=");

      if (name === cookiePair[0].trim()) {
        return decodeURIComponent(cookiePair[1]);
      }
    }

    return;
  };

  return Object.freeze({
    validateUser,
    getCookie
  });
};

export default ValidationUtility;
