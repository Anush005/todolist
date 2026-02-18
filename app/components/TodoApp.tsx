'use client';
import{useState,useEffect} from 'react';

interface Todo{
    id: string;
    text: string;
    completed: boolean;
}

export default function TodoApp() {
    const [todos,setTodos]=useState<Todo[]>([]);
    const[input,setInput]=useState('');
    const[mounted,setMounted]=useState(false);
    useEffect(()=> {
        setMounted(true);
        const savedTodos=localStorage.getItem('todos');
        if(savedTodos) {
            try{ setTodos(JSON.parse(savedTodos));
            } catch(error) {
                console.error('Failed to parse todos from localStorage:',error);
            }
        }
    },[]);
    useEffect(()=>{
        if(mounted){
            localStorage.setItem('todos',JSON.stringify(todos));
        }
    },[todos,mounted]);
    const generateId=()=> {
        return Date.now().toString(36)+Math.random().toString(36).substr(2);
    };
    const addTodo=()=> {
        if(input.trim() ==='')return;
        
        const newTodo:Todo={
            id:generateId(),
            text:input,
            completed:false,
        };
        setTodos([...todos,newTodo]);
        setInput('');
    };

    const deleteTodo=(id:string)=> {
        setTodos(todos.filter((todo)=>todo.id !==id));
    };
    const toggleTodoCompletion=(id:string)=> {
        setTodos(todos.map(todo=>({
            ...todo,
            completed:todo.id===id?!todo.completed:false
            
        }))
    );
    };

    const totalTodos=todos.length;
    const completedTodos=todos.filter((todo)=>todo.completed).length;
    const pendingTodos=totalTodos-completedTodos;
    if(!mounted) {
        return null;

    }
    return(
        <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 py-8 px-4">
      {/* Center content container */}
      <div className="max-w-2xl mx-auto">
        {/* White card container */}
        <div className="bg-white rounded-lg shadow-lg p-8">
          {/* Title */}
          <h1 className="text-4xl font-bold text-gray-800 mb-8">My Todos</h1>

          {/* Counts Section - Three-column grid for stats */}
          <div className="grid grid-cols-3 gap-4 mb-8">
            {/* Total todos card */}
            <div className="bg-blue-50 rounded-lg p-4 border border-blue-200">
              <p className="text-gray-600 text-sm font-medium">Total Todos</p>
              <p className="text-3xl font-bold text-blue-600">{totalTodos}</p>
            </div>
            {/* Completed todos card */}
            <div className="bg-green-50 rounded-lg p-4 border border-green-200">
              <p className="text-gray-600 text-sm font-medium">Completed</p>
              <p className="text-3xl font-bold text-green-600">{completedTodos}</p>
            </div>
            {/* Pending todos card */}
            <div className="bg-orange-50 rounded-lg p-4 border border-orange-200">
              <p className="text-gray-600 text-sm font-medium">Pending</p>
              <p className="text-3xl font-bold text-orange-600">{pendingTodos}</p>
            </div>
          </div>

          {/* Input Section */}
          {/* Input and button container with better visibility */}
          <div className="flex gap-3 mb-8 p-4 bg-gradient-to-r from-blue-50 to-blue-100 rounded-lg border-2 border-blue-300">
            {/* Text input field with controlled component */}
            <input
              type="text"
              value={input} // Controlled component bound to input state
              onChange={(e) => setInput(e.target.value)} // Update state on input change
              onKeyPress={(e) => e.key === 'Enter' && addTodo()} // Add todo on Enter key
              placeholder="Add a new todo..."
              className="flex-1 px-4 py-3 bg-white border-2 border-blue-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-gray-800" // Styling with better visibility
            />
            {/* Add button */}
            <button
              onClick={addTodo} // Call addTodo function on click
              className="px-8 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors font-bold text-lg shadow-md hover:shadow-lg" // Button styling with better visibility
            >
              Add
            </button>
          </div>

          {/* Todos List */}
          {/* Container for todos list with vertical spacing */}
          <div className="space-y-2">
            {/* Check if there are any todos */}
            {todos.length === 0 ? (
              // Empty state message
              <p className="text-gray-400 text-center py-8">No todos yet. Add one to get started!</p>
            ) : (
              // Loop through each todo and render it
              todos.map((todo) => (
                // Todo item container
                <div
                  key={todo.id} // Unique key for React list rendering
                  className="flex items-center gap-3 p-4 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors group"
                >
                  {/* Checkbox input */}
                  <input
                    type="checkbox"
                    checked={todo.completed} // Checkbox state based on completed status
                    onChange={() => toggleTodoCompletion(todo.id)} // Call toggle function on change
                    className="w-5 h-5 text-blue-600 rounded focus:ring-2 focus:ring-blue-500 cursor-pointer" // Checkbox styling
                  />
                  {/* Todo text with conditional styling */}
                  <span
                    className={`flex-1 text-lg ${
                      todo.completed
                        ? 'line-through text-gray-400' // Strike-through if completed
                        : 'text-gray-800' // Normal text color if not completed
                    }`}
                  >
                    {todo.text} {/* Display todo text */}
                  </span>
                  {/* Delete button - hidden by default, shown on hover */}
                  <button
                    onClick={() => deleteTodo(todo.id)} // Call delete function on click
                    className="px-3 py-1 text-red-600 hover:bg-red-50 rounded transition-colors opacity-0 group-hover:opacity-100"
                  >
                    Delete
                  </button>
                </div>
              ))
            )}
          </div>
        </div> 
      </div> 
    </div> 
  ); 
}

    