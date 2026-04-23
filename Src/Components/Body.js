import RestarentCard from "./RestarentCard";
import { useState , useEffect } from "react";
import Shimmer from "./Shimmer.js";
import { RESTAURENT_API } from "../Utilis/constants.js";
import { Link } from "react-router-dom";
const Body = () => {
  const[listOfRestaurents , setListOfRestaurents] = useState([])
 const [filterList , setFilteredList] = useState([])
 const [searchText, setSearchText] = useState("")
 const fetchData = async() =>{
  const data = await fetch(RESTAURENT_API)
  const json = await  data.json()
  // console.log(json?.data?.data?.cards[1]?.card?.card?.gridElements?.infoWithStyle?.restaurants)
  const RESTAURENTS=json?.data?.data?.cards[1]?.card?.card?.gridElements?.infoWithStyle?.restaurants
  setListOfRestaurents(RESTAURENTS)
  setFilteredList(RESTAURENTS)
 }
 useEffect(()=>{
  fetchData()
 },[])
    return ( 
        <>
        <div className="body-container">
         <div className="search-container">
          <input type="text" placeholder="Search here..." value={searchText}
          onChange={(e)=>{setSearchText(e.target.value)}}></input>
       <button style={{margin : "5px"}} 
           onClick={ () => {
          const filtered = listOfRestaurents.filter((res) =>
           res.info.name.toLowerCase().includes(searchText.toLowerCase())
          );
          setFilteredList(filtered);
            }}
            >search</button>
          <button
  className="filter-btn"
  onClick={() => {
    const filtered = listOfRestaurents.filter(
      (res) => res.info.avgRating > 4.6
    );
    setFilteredList(filtered);
  }}
>
  Top Rated Restaurants
</button>
          </div>
          <div className="res-container">
            {
            filterList.map((res) => 
            <Link  key= {res.info.id} to={"/restaurentMenu/" + res.info.id}><RestarentCard resInfo={res}/></Link>  
            )
            }
            </div>
        </div>

        </>
    )
}
export default Body