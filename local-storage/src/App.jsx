import React from "react";

const App = () => {
  const user = {
    name: "Saad",
    age: "20",
  };

  localStorage.setItem("user", JSON.stringify(user));
  const getuser = localStorage.getItem("user");
  console.log(getuser);
  console.log(typeof getuser); //String

  //convert it into object
  const getuserr = JSON.parse(localStorage.getItem("user"));
  console.log(typeof getuserr); //object
  return <div>App</div>;
};

export default App;
