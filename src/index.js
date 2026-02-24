import React from "react";
import ReactDOM from "react-dom/client";
import "./Resources/css/app.css";
import { auth } from "./firebase";
import { onAuthStateChanged } from "firebase/auth";
import Routes from "./routes";
const App = (props) => {
  return <Routes {...props} />;
};
onAuthStateChanged(auth, (user) => {
  console.log(user);
  const root = ReactDOM.createRoot(document.getElementById("root"));
  root.render(<App user={user} />);
});