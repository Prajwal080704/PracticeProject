import React, { useState } from 'react'
import ReactDOM from 'react-dom';


function Addform() {

    const [name, setName]= useState('')
    const oninputchange=(e) =>{
        console.log(e.target.value);
    }
  return (
    <div>
        <form>
            <label>
                enter text
            </label><br></br>
<input 
type='text'
onChange={(e) =>setName(e.target.value)}
/>

<h1>Typed Text:{name}</h1>
        </form>
    </div>
  )
}

export default Addform;