import React from "react";

function Dashboard(){

  const stocks = [
    {name:"Apple",symbol:"AAPL",price:"$192"},
    {name:"Tesla",symbol:"TSLA",price:"$240"},
    {name:"NVIDIA",symbol:"NVDA",price:"$120"}
  ];

  return(
    <div className="dashboard">
      {stocks.map((stock,index)=>(
        <div className="card" key={index}>
          <h2>{stock.name}</h2>
          <p>{stock.symbol}</p>
          <h3>{stock.price}</h3>
          <button>Buy</button>
        </div>
      ))}
    </div>
  )
}

export default Dashboard;