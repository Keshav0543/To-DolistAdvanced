import React from "react";
import ReactDOM from "react-dom/client";
import Top from "./src/header";
import Form from "./src/form";
import useBrain from "./src/brain";
import { BrowserRouter, Routes, Route} from "react-router-dom";



function App(){
const brain=useBrain();
    return(
        <BrowserRouter>
        <Routes>
            <Route path="/" element={<Top brain={brain}/>}></Route>
            <Route path="/form" element={<Form brain={brain}/>}></Route>
        </Routes>
        </BrowserRouter>
    )
}
const root=document.getElementById("root");
const main=ReactDOM.createRoot(root);
main.render(<App/>);