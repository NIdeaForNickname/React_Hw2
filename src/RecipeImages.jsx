import useMyCycler from "./MyCycler.jsx";
import "./MyImage.css"
import {useEffect} from "react";

function RecipeImages({ images, name }) {
    const [A, nextState, B, current] = useMyCycler({values: images});

    useEffect(() => {
        console.log("Recipe Image loaded")

        return () => { console.log("Recipe Images destroyed") }
    },[])

    return (
        <img
            src={current}
            onClick={nextState}
            alt={name}
        />
    );
}

export default RecipeImages;