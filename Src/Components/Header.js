import { LOGO_URL } from "../Utilis/constants";
import { useState } from "react";
import { Link } from "react-router-dom";
const Header = () =>{
    const [value , setValue] = useState("LogIn")
    return(
        <>
        <div className="header-container">
            <div className="logo-container">
             <img  className="logo" src={LOGO_URL} alt="res-logo"></img>
            </div>
            <div className="nav-container">
                <ul>
                    <li><Link to="/">Home</Link></li>
                    <li><Link to="/about">About</Link></li>
                    <li><Link to="/contactUs">Contact Us</Link></li>
                    <li>Cart</li>
                    <button style={{marginRight : "5px"}}
                      onClick={() =>
                      setValue(value === "LogIn" ? "LogOut" : "LogIn")
                                          }
>
  {value}
</button>
                </ul>
            </div>
        </div>
        </>
    )
}
export default Header;