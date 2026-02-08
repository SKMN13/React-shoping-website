import { Link, useParams } from "react-router";


function Home(){
    console.log("hi");
    let neUser="jack";
   // let {newUser}=useParams()
    return(
        <>
        <div className="h">Home   </div>
        <Link to={`/login/${neUser}`}>Login</Link>
        </>
    )
}

export default Home;