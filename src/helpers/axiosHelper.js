import axios from "axios";
const rootApiEp = "http://localhost:8000/api/v1";

const getAccessJWT = () => {
  return localStorage.getItem("accessJWT");
}
const apiProcessor = async ({ method, url, data, headers }) => {
  try {
    const response = await axios({
      method,
      url,
      data,
      headers
    });

    return response.data;
  } catch (error) {
    return {
      status: "error",
      message: error.message,
    };
  }
};

// post new user
export const postNewUser = (data) => {
  const obj = {
    method: "post",
    url: rootApiEp + "/users",  
    data,
  };
  return apiProcessor(obj);
};

// login user
export const loginUser = (data) => {
  const obj = {
    method: "post",
    url: rootApiEp + "/users/login",
    data,
  };
  return apiProcessor(obj);
};

// get user profile

export const getUser = () => {
  const obj = {
    method: "get",
    url: rootApiEp + "/users",  ///:8000/api/v1";
    headers: {
      Authorization: getAccessJWT()
    },
  };
  return apiProcessor(obj);
};

// post new transaction
export const postNewTransaction = (data) => {
  const obj = {
    method: "post",
    url: rootApiEp + "/transactions",
    data,
    headers: {
      Authorization: getAccessJWT()
    },
  };
  return apiProcessor(obj);
};

// ### get all transactions of one user api calls
export const fetchTransactions = () => {
  const obj = {
    method: "get",
    url: rootApiEp + "/transactions",
    headers: {
      Authorization: getAccessJWT()
    },
  };
  return apiProcessor(obj);
};