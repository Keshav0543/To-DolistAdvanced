import { useNavigate } from "react-router-dom";

function Top({brain}){
    const navigate=useNavigate();
    const {filteredArray ,SearchLogic}=brain;
    return(
        <>
        <div className="nav-bar">
        <p>{brain.hours>=12?"Good AfterNoon": "Good Morning" }</p>
        <h1>toDo</h1>
        </div>

        <div className="search-bar">
            <input type="text" placeholder="Search For task..." onChange={(e)=>SearchLogic(e.target.value)}></input>
        </div>

        <div className="card-info">
            {filteredArray ?.map((l)=>(
                <div className="card-content" key={l.id}>
                    <div className="title-content">
                        <h3>{l.title}</h3>
                        <p>created on: {l.day} {" "}{l.create_hour}{":"}{l.create_min} {l.create_hour>=12?"Pm":"Am"}</p>
                    </div>

                    <div className="content-info">
                        <p>{l.Description}</p>
                    </div>

                    <div className="category">
                        <p>{l.categoryIcons[l.category]}{" "}{l.category}</p>
                    </div>
                </div>
            ))}
        </div>

        <div className="footer">
            <button onClick={()=>navigate("/form")}>+</button>
        </div>
        </>
    )
}

export default Top;