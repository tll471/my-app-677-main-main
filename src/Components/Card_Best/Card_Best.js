import React from "react";
import './Card_Best.css'

function Card_Best1(props)
{
   const [state, setState] = React.useState("⭐");
       
      function func()
      {
          if(state == '⭐')
          {
            setState ('✨');
            props.setCount(props.count + 1);
          }
          else if(state == '✨')
          {
            setState ('⭐');
            props.setCount(props.count - 1);
          }
      }
     

  return(
     <div className="Card">
        <p className="Favorite_em" onClick={func}>{state}</p>
        <img src={props.picture} alt='picture' className="pictures"></img>
        <p className="main_text">{props.text}</p>
        <p className="stars">{props.stars}</p>
        <div className="main_div">
          <p className="price2">{props.price}</p>
          <p className="buy_it">🛒</p>
        </div>
    </div>
  )
}


export function Card_Best()
{
  const [count, setCount] = React.useState(0);
  function func2()
    {
      if(count == 0)
      {
        
      }
    }
  return(
    <main>
      <p className="count"> Favorites count: {count}</p>
      <button onClick={func2}>click</button>
      

        <div className="cards_place">
          <Card_Best1 picture='./first.webp' text='Телевізор Ergo QLED 43" 43JUQ7500' stars='⭐⭐⭐⭐' price='9900₴' count={count} setCount={setCount}></Card_Best1>
          <Card_Best1 picture='./second.avif' text='Телевізор Haier QLED 55" H55S80FUX' stars='⭐⭐⭐⭐⭐' price='17 999₴' count={count} setCount={setCount}></Card_Best1>
          <Card_Best1 picture='./third.webp' text='Телевізор Samsung 50" UE50U8000FUXUA' stars='⭐⭐⭐' price='23 999₴' count={count} setCount={setCount}></Card_Best1>
          <Card_Best1 picture='./fourth.webp' text='Телевізор Samsung QLED 43" QE43Q7FAAUXUA' stars='⭐⭐⭐⭐' price='31 999₴' count={count} setCount={setCount}></Card_Best1>                    
          <Card_Best1 picture='./fiveth.webp' text='Телевізор LG 43" 43NANO81A6A' stars='⭐⭐⭐⭐' price='11 999₴' count={count} setCount={setCount}></Card_Best1>
          <Card_Best1 picture='./sixth.webp' text='Телевізор Ergo 55" 55GUS6500' stars='⭐⭐⭐⭐⭐' price='16 999₴' count={count} setCount={setCount}></Card_Best1>
          <Card_Best1 picture='./seventh.webp' text='Телевізор Ergo 43" 43JFS6800' stars='⭐⭐' price='5 999₴' count={count} setCount={setCount}></Card_Best1>
          <Card_Best1 picture='./eighth.webp' text='Телевізор Xiaomi TV A Pro 32" (L32M8-A2ME)' stars='⭐⭐⭐' price='16 999₴' count={count} setCount={setCount}></Card_Best1>                    
        </div>
    
    </main>
  ) 
}
