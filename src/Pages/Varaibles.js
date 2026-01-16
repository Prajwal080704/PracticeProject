import React from "react";
import ReactDom from "react-dom/client";
import App from "./App";

const a = 10;
const b = 20;
 
const root = ReactDom.createRoot(document.getElementById("root"));
root.render(
    <React.StrictMode>
        <app a={a} b={b}>

        </app>
    </React.StrictMode>

);