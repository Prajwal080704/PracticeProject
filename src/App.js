// import { BrowserRouter as Router, Routes, Route, Link, Form } from "react-router-dom";
// import Home from "./Pages/Home";
// import About from "./Pages/About";
// import Contact from "./Pages/Contact";
// import DataFetcher from "./Pages/Datafetcher";
// import LoginForm from "./Pages/Login";



// function App() {
//   return (
//     <Router>
//       <nav className="navbar">
//         <Link to="/" className="nav-link">Home</Link>
//         <Link to="/about" className="nav-link">About</Link>
//         <Link to="/contact" className="nav-link">Contact</Link>
//               <Link to="/datafetch" className="nav-link">Data fetch</Link>
//               <Link to="/Form" className="nav-link">Go to form</Link>

//       </nav>

//       <div className="content">
//         <Routes>
//           <Route path="/" element={<Home />} />
//           <Route path="/about" element={<About />} />
//           <Route path="/contact" element={<Contact />} />
//           <Route path="/datafetch" element={<DataFetcher />} />
//           <Route path="/Form" element={<LoginForm/>}/>

          
//         </Routes>
//       </div>
//     </Router>
//   );
// }


// export default App;

// import React from "react";
// import Users from "./Users";

// import Users from './Users'
// function App() {
//   return (
//     <div>
//       <h1>My Existing App</h1>

//       {/* Add component here */}
//       <Users />
//     </div>
//   );
// }
// export default App;

// import Timer from "./Timer";

// function App() {
//   return (
//     <div>
//       <Timer/>
//     </div>
       

//   );
// }

// export default App;

// import React from "react";
// import TodoApp from "./TodoApp";

// function App() {
//   return (
//     <div>
//       <TodoApp />
//     </div>
//   );
// }

// export default App;


// import React from "react";
// import RandomUserFetcher from "./RandomUserFetcher";

// // function App() {
// //   return (
// //     <div>
// //       <RandomUserFetcher />
// //     </div>
// //   );
// // }

// // export default App;



// import React from "react";
// import UserTable from "./UserTable";

// function App() {
//   return (
//     <div>
//       <UserTable />
//     </div>
//   );
// }

// export default App;

// import UsersTable from "./UserTable";
// import Example from "./Pages/Example";
// import Lists from "./Pages/Lists";
// import ListClick from "./Pages/ListClick";
// import Formreact from "./Pages/Formreact";


// function App() {
//   return (
//     <div style={{height:"100vh",border:"5px solid red"}}>
//       <h2 style={{ textAlign: "center" }}>Users Table</h2>
//       <ListClick/>
//       <UsersTable />
//       <Example/>
//       <Lists/>
//       <Formreact/>
      
//     </div>
//   );
// }

// export default App;


// function App() {
//   const studentName = "Amit";
//   const marks = 78;

//   return (
//     <div>
//       <h2>Student {studentName} has scored {marks} marks</h2>
//       <h3>{marks >= 40 ? "Pass" : "Fail"}</h3>
//     </div>
//   );
// }

// export default App;


// import Student from "./Student";

// function App() {
//   return (
//     <div>
//       <Student name="Rahul" age={22} />
//     </div>
//   );
// }

// export default App;


// function App() {
//   const handleClick = () => {
//     alert("Button Clicked!");
//   };

//   return (
//     <div>
//       <button onClick={handleClick}>Click Me</button>
//     </div>
//   );
// }

// export default App;

// import Welcome from "./Pages/Welcome";
// import Student from "./Pages/Student";
// import Addform from "./Pages/Addform";


// function App() {
//   return (
//     <div>
//       <Welcome />
//       <Student name="Rahul" age={22} />
//       <Addform></Addform>
     
//     </div>
//   );
// }

// export default App;


// import React from 'react'
// import Multipleinputs from './Pages/Multipleinputs'
// function App() {
//   return (
//     <div>

//       <Multipleinputs></Multipleinputs>
//     </div>
//   )
// }

// export default App;



// App.js
// import React, { useEffect, useState } from "react";
// import ProtectedProfile from "./Pages/ProtectedProfile";

// function App() {
//   const [isLoading, setIsLoading] = useState(true);

//   useEffect(() => {
//     // simulate API fetch
//     setTimeout(() => {
//       setIsLoading(false);
//     }, 2000);
//   }, []);

//   const login = () => {
//     localStorage.setItem("token", "fake-token");
//     window.location.reload();
//   };

//   const logout = () => {
//     localStorage.removeItem("token");
//     window.location.reload();
//   };

//   return (
//     <div>
//       <h1>HOC Authentication Example</h1>

//       <button onClick={login}>Login</button>
//       <button onClick={logout}>Logout</button>

//       <hr />

//       <ProtectedProfile isLoading={isLoading} />
//     </div>
//   );
// }

// export default App;

import React,{Suspense,lazy} from "react";
const About=lazy(()=>import("./Pages/About"));
function App() {

  return (
   <Suspense fallback={<div>Loading...</div>}>
      <About/>
   </Suspense> 
   
  )
}

export default App;






