import React from "react";
import './task2.css'
export function UserData() {
  
    const [state, setState] = React.useState("☀");
     
    function func()
    {
        if(state == '☀')
        {
          let value = '🌑'
          setState (value);
          document.body.classList.add("Dark")
        }
        else if(state == '🌑')
        {
          let value = '☀'
          setState (value);
          document.body.classList.remove("Dark")
        }
        
    }
    return (
      <div>
       <button onClick={func}>{state}</button>
        <div className="sigma">
            <p className={state}>
            <img src='./low-cortisol-meme-12.jpg' className="picture_ronaldo"></img>
            "Телевизор отупляет и убивает много времени. Выключите его, и вы сохраните несколько клеток вашего мозга. Однако будьте осторожны — отупеть можно и за компьютером Apple".  <br></br>
            "Будь честен с самим собой, и с людьми, всегда делай все вовремя, никогда не сдавайся, иди к своим целям, даже если все плохо".
            <br/>
            </p>
        </div>
        
        
      </div>
    );
  }






// import React from "react";
// import './task2.css'
// export function UserData() {
  
//     const [user, setUser] = React.useState({name:"Tom", age: 36});
     
//     function handleNameChange(event) { 
//       setUser({name: event.target.value, age: user.age});   
//    }
     
//     function handleAgeChange(event) {   
//       setUser({name: user.name, age: event.target.value});   
//    }
//     return (
//       <div>
//         <h3>Имя: {user.name}</h3>
//         <h3>Возраст: {user.age}</h3>
         
//         <div>
//           <p>Имя: <input type="text" value = {user.name} onChange={handleNameChange} /></p>
//           <p>Возраст: <input type="number" min="0" max="110" value={user.age} onChange={handleAgeChange} /></p>
//         </div>
//       </div>
//     );
//   }