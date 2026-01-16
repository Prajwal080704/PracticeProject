import React, {useMemo,useState} from 'react';


function Simplecalculator() {
const [count,setcount] = useState(0);
const [num,setNum] = useState(5);
 
const factorial = useMemo(() => {
    console.log("calculating factorial...");
    let fact = 1;
    for (let i=1; i <= num; i++){
        fact *=i;

    }
    return fact;
},[num]);




    return (
        
    <div><h2>factorial of {num}:{factorial}</h2>
    <button onClick={() => setNum(num + 1)}>change number</button>
    
    <button onClick={() => setcount(count + 1)}>re-render({count})</button>
    </div>
  );
}

export default Simplecalculator;