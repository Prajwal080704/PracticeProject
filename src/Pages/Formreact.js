import React,{useState} from 'react'
function Formreact() {
    const[name,setName]= useState('');
    const handlesubmit = (e) => {
        e.preventDefault();

                alert(`you clicked on ${name}`);

    };
  return (
    
    <form onSubmit={handlesubmit} style={{background:'green', height:'10vh'}}>Form
    <input type = "text"
    value={name}
    onChange={(e) => setName(e.target.value)}
    placeholder="enter your name"
    />

    
   <button type='submit'>submit</button>
    </form>

  )
}

export default Formreact;