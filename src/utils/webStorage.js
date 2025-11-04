import {isLocal} from "./helper";

export const getToken = () => {
  if (isLocal()) {
    return "token_mock";
  } else {
    // 生产环境获取token/cookie的方式
    const result = localStorage.getItem("token");
    return result;
  }
};

export const setToken = (val) => {
  localStorage.setItem("token", val);
};

export const getUserInfo = () => {
  const result = localStorage.getItem("userInfo") ?? {};
  return JSON.parse(result);
};

export const setUserInfo = (val) => {
  localStorage.setItem("userInfo", JSON.stringify(val));
};

export const clearStorage = () => {
  localStorage.clear();
};
