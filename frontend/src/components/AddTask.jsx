   

import { useState } from 'react'
import '../style/addtask.css'
import {useNavigate} from 'react-router-dom';
   export default function AddTask(){
    const[taskData,setTaskData]=useState()
    const navigate=useNavigate();
    const handleAddTask=async()=>{
        console.log(taskData);
        let result=await fetch("http://localhost:3200/add-task",{
            method:"POST",
            body:JSON.stringify(taskData),
            headers:{'Content-Type':'application/json'}

        });
        result=await result.json();
        if(result){
            navigate("/")
            console.log("new task added");
        }
    }
    

    return(
        <div className="container">
            <h1>Add new Task</h1>
       
        <label htmlFor="title">Title</label>
        <input onChange={(event)=>setTaskData({...taskData,title:event.target.value})} type="text" name="title" placeholder="Enter task title"/>
        <label htmlFor="description">Description</label>
        <textarea onChange={(event)=>setTaskData({...taskData,description:event.target.value})}rows={4} name="description" placeholder="Enter task description" id=""></textarea>
        <button onClick={handleAddTask}className="submit">Add new Task</button>

       
        </div>
    )
        
    
}