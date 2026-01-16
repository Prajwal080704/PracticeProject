import React ,{useEffect,useState}from 'react';
import ReactDom from 'react-dom/client';


function Example() {
    const[currentTime,setCurrentTime]=useState(new Date().toLocaleTimeString());
    useEffect(() => {
        const interval = setInterval(() => {
            setCurrentTime(new Date().toLocaleTimeString());
        }, 1000);
  return () =>clearInterval(interval);
 },[]);
 return (
<div>
    <h1>welcome</h1>
<h2>{currentTime}</h2>
</div>
 )
}


  


export default Example