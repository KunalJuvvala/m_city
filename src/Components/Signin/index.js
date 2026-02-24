import React, { useState } from "react";

import { auth } from "../../firebase";
import { signInWithEmailAndPassword } from "firebase/auth";
import { useNavigate } from "react-router-dom";

import { CircularProgress } from "@mui/material";
// import { Redirect } from "react-router-dom";

import { useFormik } from "formik";
import * as Yup from "yup";

const SignIn = (props) => {
const navigate = useNavigate();
  const [loading, setLoading] = useState(false);

  const formik = useFormik({
    initialValues: {
      email: "",
      password: "",
    },
    validationSchema: Yup.object({
      email: Yup.string()
        .email("Invalid email address")
        .required("The email is required"),
      password: Yup.string().required("The email is required"),
    }),
    onSubmit: (values) => {
      setLoading(true);
      submitForm(values);
    }
  });

  const submitForm = (values) => {
    setLoading(true);
    signInWithEmailAndPassword(auth, values.email, values.password)
      .then(() => {
        // props.history.push("/dashboard");
        navigate('/dashboard');
      })
      .catch((error) => {
        setLoading(false);
        alert(error);
      });
  };

  // const submitForm = (values) => {
  //     firebase.auth()
  //     .signInWithEmailAndPassword(
  //         values.email,
  //         values.password
  //     ).then(()=>{
  //         // show success toast
  //         props.history.push('/dashboard');
  //     }).catch(error=>{
  //         setLoading(false);
  //         alert(error);
  //         // show toasts
  //     })
  // }

  return (
    <div className="container">
      <div className="signin_wrapper" style={{ margin: "100px" }}>
        <form onSubmit={formik.handleSubmit}>
          <h2>Please log in</h2>
          <input
            name="email"
            placeholder="Email"
            onChange={formik.handleChange}
            onBlur={formik.handleBlur}
            value={formik.values.email}
          />

          {formik.touched.email && formik.errors.email ? (
            <div className="error_label">{formik.errors.email}</div>
          ) : null}

          <input
            name="password"
            type="password"
            onChange={formik.handleChange}
            onBlur={formik.handleBlur}
            value={formik.values.password}
          />

          {formik.touched.password && formik.errors.password ? (
            <div className="error_label">{formik.errors.password}</div>
          ) : null}

          {loading ? (
            <CircularProgress color="secondary" className="progress" />
          ) : (
            <button type="submit">Log in</button>
          )}
        </form>
      </div>
    </div>
  );
};

export default SignIn;