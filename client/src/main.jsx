// Entry point. Wraps the app with Redux store, BrowserRouter, and the global ToastContainer.

import React from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import { Provider } from "react-redux";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

import App from "./App";
import store from "./app/store";
import "./index.css";

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    {/* Redux global state */}
    <Provider store={store}>
      {/* Client-side router */}
      <BrowserRouter>
        <App />

        {/* Global toast notifications — dark-theme styled in index.css */}
        <ToastContainer
          position="bottom-right"
          autoClose={3500}
          hideProgressBar={false}
          newestOnTop
          closeOnClick
          pauseOnFocusLoss
          draggable
          pauseOnHover
          theme="dark"
          toastClassName="!font-medium"
        />
      </BrowserRouter>
    </Provider>
  </React.StrictMode>,
);
