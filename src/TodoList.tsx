import {useState} from 'react'
import "bootstrap/dist/css/bootstrap.min.css";

type Todo = {
    id:number;
    text:string;
};



const TodoList = () => {
  const [text, setText] = useState("");
  const [todos,setTodos] = useState<Todo[]>([]);

  const AddFunction = ()=>{
    
    const newTodo = {id: Date.now(), text: text};
        setTodos([...todos,newTodo])
        setText('')
}

const DeleteTodo = (id: Number)=>{

    setTodos(todos.filter((todo)=> todo.id !== id));

};
  
    return (
    <div>
        <h1>To do List</h1>
      <input value={text} onChange={(e)=> setText(e.target.value)}>
  
      </input>
          <button className="btn btn-primary ms-3" onClick={AddFunction}>Add To do </button>

          <ul>
            {todos.map((todo)=>(
                <li key={todo.id}> {todo.text}
                 <button
            className="btn btn-danger btn-sm ms-3"
            onClick={() => DeleteTodo(todo.id)}
          >
            Delete
          </button>
                </li>
        
            ))}
          </ul>
          
    </div>
  )
}

export default TodoList
