import UserClass from "./UserClass";
import React from "react";
class About extends React.Component{
    constructor(props){
        super(props)
       this.state = ({
            "login" : "dummy",
            "id"   : 1233,
            "avatar_url" : "wewwrr",
        })
        // console.log("parent constructor rendered")
    } 
    async componentDidMount(){
      const data = await fetch("https://api.github.com/users/vinay17")
      const json = await data.json()
      this.setState(json)
    //   console.log("parent componentdidmount rendered")
    }
    render(){
        // console.log("parent render rendered")
         return(
        <>
        <div className="about">
         <h1>WELCOME TO OUR FOOD PAGE</h1>
         <h2>we are newly started food agency</h2>
         <h2>{this.state.login}</h2>
         <h2>{this.state.id}</h2>
        <img
          src={this.state.avatar_url}
          alt="GitHub Avatar"
            width="100"
/> 
         <UserClass name="vinay" location="Hyderabad"/>
         <UserClass name="veerapaneni" location="sankarapuram"/>
        </div>
        </>
    )
    }
   
}
export default About ; 