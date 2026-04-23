import React from "react";
class UserClass extends React.Component{
    constructor(props){
        super(props)
        this.state={
            count : 0
        }
        // console.log(this.props.name ," constructor rendered")
    }
    componentDidMount(){
        //  console.log(this.props.name ,  " compononetdidmount rendered")
    }

    render(){
        //  console.log(this.props.name, " render rendered")
        const {name , location} = this.props
        return(
            <div className="userclass">
                <h1>{name}</h1>
                <h1>{location}</h1>
                <h3>{this.state.count}</h3>
                <button onClick={
                    ()=>{
                        this.setState({
                            count : this.state.count + 1
                        })
                    }
                }>increse count</button>
            </div>
        )
    }
}
export default UserClass;