import { IMG_URL } from "../Utilis/constants";

const RestarentCard = ({resInfo}) => {
     const {name ,costForTwo , cuisines , avgRating , cloudinaryImageId} = resInfo.info;
    return(
        <>
        <div className="card">
            <img className="res-logo" src={ IMG_URL+ cloudinaryImageId}/>
             <h3>{name}</h3>
             <h3>{costForTwo}</h3>
             <h3>{cuisines.join(",")}</h3>
             <h3>{avgRating}</h3>
        </div>
        </>
    )
}
export default RestarentCard;