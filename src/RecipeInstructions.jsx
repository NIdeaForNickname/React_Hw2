import useMyCycler from "./MyCycler.jsx";
import MyButton from "./MyButton.jsx";
import {useEffect} from "react";

function RecipeInstructions({ instructions }) {
    const [ind, nextState, prevState, current] = useMyCycler({values: instructions});

    useEffect(() => {
        console.log("instruction updated");
    })

    return (
        <>
            <h2>Instructions</h2>
            <p>
                Step {ind + 1} of {instructions.length}:
            </p>
            <p>{current}</p>
            <div>
                <MyButton onClickA={prevState} text="Prev"/>
                <MyButton onClickA={nextState} text="Next"/>
            </div>
        </>
    );
}

export default RecipeInstructions;