import { Component } from "react";
import './App.css'


class FruitsCounter extends Component{
  state={isBanana:0,isMango:0}

  onClickBanana = () => {
    this.setState(preveState => ({
      isBanana:preveState.isBanana + 1 
    }))
  }
  onClickMango = () => {
    this.setState(preveState => ({
      isMango:preveState.isMango + 1 
    }))
  }
  render(){
    const {isBanana,isMango} = this.state 
    return(
      <div className="app-container">
      <h1 className="heading">Count How Many Fruits Eat</h1>
        <div className="fruit-container">
        
        <div className="banana-contianer">
        <h1 className="eat-banana">I Eat <span className="count">{isBanana}</span> Banana</h1>
        <img src="https://images.unsplash.com/photo-1571771894821-ce9b6c11b08e?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NHx8YmFuYW5hfGVufDB8fDB8fHww" className="bananaImage"/><br/>
        <button className="buttonBanana" onClick={this.onClickBanana}>Eat Banana</button>

        </div>
        <div className="banana-contianer">
        <h1 className="eat-mango">I Eat <span className="count">{isMango}</span> Mango</h1>
        <img src="https://media.istockphoto.com/id/1398814319/photo/indian-mangoes-in-basket-blue-dark-background-close-up-view.webp?s=1024x1024&w=is&k=20&c=I17955DS4tap7zRdl-hP1LKBHnQXgcLgBAvx4O2s3CE=" className="mangoImage"/><br/>
        <button className="buttonBanana" onClick={this.onClickMango}>Eat Mango</button>

        </div>

        </div>
      </div>
    )
  }
}

export default FruitsCounter