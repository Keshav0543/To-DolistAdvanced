import React from "react";
import { useState, useEffect } from "react";

function useBrain() {
    const [title, setTitle] = useState("");
    const [Description, setDescription] = useState("");
    const [category, setCategory] = useState("");
    const [target, setTarget] = useState("");
    const [data, setdata] = useState([]);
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
            categoryIcons
        }

        setdata((info) => [...info, rawdata]);
        console.log(data);

        setTitle(""); setCategory(""); setDescription(""); setTarget("");
    }

    return { setTitle, setDescription, setCategory, handleData, setTarget, title, Description, category, target, data };
}

export default useBrain;