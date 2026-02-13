import React from "react";
import { useState, useEffect } from "react";

function useBrain() {
    const [title, setTitle] = useState("");
    const [Description, setDescription] = useState("");
    const [category, setCategory] = useState("");
    const [target, setTarget] = useState("");
    const [data, setdata] = useState([]);
    const [date,setdate]=useState(new Date());
    const week=[ "sunday", "monday","tuesday","wednesday","thursday","friday","saturday"];
    const day=week[date.getDay()];
    const hours=date.getHours();
    const min =date.getMinutes();
    const [search,setsearch]=useState("");
    const filteredArray=data.filter((task)=>
    task.title.toLowerCase().includes(search.toLowerCase())||
    task.Description.toLowerCase().includes(search.toLowerCase())
    );

    useEffect(()=>{
        let interval=setInterval(()=>{
            setdate(new Date());
        },1000);

        return ()=>clearInterval(interval);
    },[]);
        
    const categoryIcons = {
        coding: "💻",
        homework: "📚",
        fitness: "🏋️",
        personal: "📝",
        shopping: "🛒"
    }

    function handleData() {
        let rawdata = {
            id: Date.now(),
            title,
            Description,
            category,
            target,
            categoryIcons,
            day,
            create_hour:(new Date).getHours(),
            create_min:(new Date).getMinutes(),
        }

        setdata((info) => [...info, rawdata]);

        setTitle(""); setCategory(""); setDescription(""); setTarget("");
    }



    function SearchLogic(val){
        setsearch(val);
    }

    return { setTitle, setDescription, setCategory, handleData, setTarget, title, Description, category, target, filteredArray ,hours,SearchLogic};
}

export default useBrain;