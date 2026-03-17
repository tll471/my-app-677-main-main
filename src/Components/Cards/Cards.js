import React from "react";
import './Cards.css'

function Card1(props)
{
  const style2 =
  {
    backgroundColor: props.color, //dddddddddddddd
  }
  return(
     <div className="Main_Card">
        <div className="topic" style={style2}>{props.title}</div>
        <div className="price">{props.price}</div>
        <div className="menu">
          <div className="menu1">{props.opt1=='true' ? "✔" : "❌"}  Sample Text Here</div>
          <div className="menu1">{props.opt2=='true' ? "✔" : "❌"}  Other Text Here</div>
          <div className="menu1">{props.opt3=='true' ? "✔" : "❌"}  Text Space Goes Here</div>
          <div className="menu1">{props.opt4=='true' ? "✔" : "❌"}  Description Space</div>
        </div>
        <div className="last" style={style2}>{props.text}</div>
    </div>
  )
}


export function Card()
{
  return(
    <main>
        <div className="cards">
          <Card1 title="Basic" price = "$2.99" color="green" opt1='true' opt2='false' opt3='false' opt4='false' text="SELECT PACKAGE"></Card1>
          <Card1 title="Standart" price = "$5.99" color="darkcyan" true="✔" false="❌" opt1='true' opt2='true' opt3='true' opt4='false'  text="SELECT PACKAGE"></Card1>
          <Card1 title="Premium" price = "$0.99" color="blue"true="✔" false="❌" opt1='true' opt2='true' opt3='true' opt4='true'  text="SELECT PACKAGE"></Card1>
        </div>
    
    </main>
  ) 
}
