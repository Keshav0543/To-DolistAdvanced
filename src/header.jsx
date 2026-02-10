import { useNavigate } from "react-router-dom";

function Top({brain}){
    const date=new Date();
    let hour=date.getHours();
    const navigate=useNavigate();
    const {data}=brain;
    return(
        <>
        <div className="nav-bar">
        <p>{hour>=12?"Good AfterNoon": "Good Morning" }</p>
        <h1>toDo</h1>
        </div>

        <div className="search-bar">
            <input type="text" placeholder="Search For task..." onChange={(e)=>e.target.value}></input>
        </div>

        <div className="card-info">
            {data?.map((l)=>(
                <div className="card-content" key={l.id}>
                    <div className="title-content">
                        <h3>{l.title}</h3>
                        <p>created on:</p>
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