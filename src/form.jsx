import { useNavigate } from "react-router-dom";


function Form({ brain }) {
    const navigate = useNavigate();
    const { setTitle, setDescription, setCategory, handleData, setTarget, title, Description, category, target } = brain
    return (
        <>
            <div className="title">
                <h2>Add New Task</h2>
                <button onClick={() => navigate("/")}>Back</button>
            </div>

            <div className="content-form">
                <form onSubmit={(e) => {
                    e.preventDefault();
                    handleData();
                    navigate("/");
                }}>
                    <div className="name">
                        <input type="text" placeholder="Task Name*" name="TaskName" required value={title} onChange={(e) => setTitle(e.target.value)}></input>
                    </div>

                    <div className="Description">
                        <textarea placeholder="Task Description" name="Description" required value={Description} onChange={(e) => setDescription(e.target.value)}></textarea>
                    </div>

                    <div className="category-section" >
                        <select value={category} onChange={(e) => setCategory(e.target.value)}>
                            <option value="" disabled>
                                Select Category
                            </option>

                            <optgroup label="⭐ Favorite Categories">
                                <option value="coding">💻 Coding</option>
                            </optgroup>

                            <optgroup label="📂 Other Categories">
                                <option value="homework">📚 Homework</option>
                                <option value="fitness">🏋️ Fitness</option>
                                <option value="personal">📝 Personal</option>
                                <option value="shopping">🛒 Shopping</option>
                            </optgroup>
                        </select>
                    </div>

                    <div className="date-time">
                        <input type="datetime-local" value={target} onChange={(e) => setTarget(e.target.value)}></input>
                    </div>

                    <div className="btn1">
                        <button>Submit</button>
                    </div>
                </form>
            </div>
        </>
    )
}

export default Form;