function storeJwt(jwt) {
  if (localStorage) {
    localStorage.setItem("token", jwt);
  } else {
    throw Error("LocalStorage Error");
  }
  console.log(getJwt());
}

function getJwt() {
  return localStorage.getItem("token");
}

function clearJwt() {
  if (localStorage) {
    localStorage.removeItem("token");
    localStorage.removeItem("userId");
  } else {
    throw Error("LocalStorage Error");
  }
}

function storeUserInfo(userId) {
  localStorage.setItem("userId", userId);
}

function getUserId() {
  return localStorage.getItem("userId");
}

export { storeJwt, getJwt, clearJwt, storeUserInfo, getUserId };
