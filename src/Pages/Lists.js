import React ,{Fragment}from 'react'

function Lists() {
    const food = ['coffe','tea','cold coffe'];
    const users = [
        {id:1,name:'geeks',age:'25'},
         {id:2,name:'geeks',age:'25'},
         {id:3,name:'geeks',age:'25'},
    ];

  return (
    <Fragment>
    
    <div>food
        <h1>menu food </h1>
        <ol>
            {food.map((item,index) => (
                <li key ={index}>{item}</li>
            ))}
        </ol>
    </div>

    <div>
<ul>
    {users.map((user) => (
        <li key ={user.id}>
            {user.name} is {user.age} years old.
        </li>
   ) )}
</ul>
    </div></Fragment>
  
  )
}

export default Lists;