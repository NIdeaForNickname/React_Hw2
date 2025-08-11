import { useState, useEffect } from "react";

function useMyCycler({values}){
    const [ind, update] = useState(0)
    const [val, setVal] = useState(values[0])

    useEffect(() => {
        setVal(values[ind]);
    }, [ind, values]);

    function nextState(){
        update((ind + 1) % values.length)
    }

    function prevState(){
        update((ind - 1 + values.length) % values.length)
    }


    return [ind, nextState, prevState, val]
}

export default useMyCycler