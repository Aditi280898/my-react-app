import { useState } from "react";
import "./App.css";
function App() {
  const [message , setMessage] = useState(
    "Welcome to my first React project."
  );
  const changeMessage =()=> {
    if (message === "Welcome to my first React project."){
        setMessage("Thanks for visiting my React project! 🎉");
    }
    else {    setMessage("Welcome to my first React project.");

      
    }

  };
   return (
    <div className="container">
      <h1>Hello, I'm Aditi Singh 👋</h1>
     <h2>Web Designer | Learning React.js 🚀</h2>

<p>{message} </p>
<button onClick={changeMessage}>Click me</button>
    </div>
   );
}

export default App;

// import "./App.css";
// import { useState } from "react";

// function App() {
//   const [message, setMessage] = useState(
//     "Welcome to my first React project."
//   );

//   const changeMessage = () => {
//     setMessage("Thanks for visiting my React project! 🎉");
//   };

//   return (
//     <div className="container">
//       <h1>Hello, I'm Aditi Singh 👋</h1>
//       <h2>Web Designer | Learning React.js 🚀</h2>

//       <p>{message}</p>

//       <button onClick={changeMessage}>Click Me</button>
//     </div>
//   );
// }

// export default App;