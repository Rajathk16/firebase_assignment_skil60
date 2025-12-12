"use client"
import { useState } from "react";
import {User} from '../core/userStore';
import taskStore from "../core/tasksstore";

import { useRouter } from "next/navigation";

export default function Home() {
  const[id,setId]=useState("");
  const[Task,setTask]=useState("");
  const[date,setDate]=useState("");
   const { addTask } = taskStore();
   const { tasks} = taskStore();
    const { deleteTask } = taskStore();
    const router=useRouter();
      const email = User((state) => state.email);
    return(
        <div className="dashboard-container">
            <div className="dashboard-card">
            <p className="dashboard-title">DashBoard</p>
            <p className="subtitle">
          Logged in as: <span>{email}</span>
        </p>
        <div>
          <div className="task-form">
            <input
              placeholder="Id"
              type="text"
              onChange={(event) => {
                setId(event.target.value);
              }}
            />
            <input
              placeholder="Task"
              type="text"
              onChange={(event) => {
                setTask(event.target.value);
              }}
            />
            <input
              placeholder="Date"
              type="date"
              onChange={(event) => {
                setDate(event.target.value);
              }}
            />
            <button
              onClick={(event) => {
                console.log(id);
                console.log(Task);
                console.log(date);
                addTask({
                  key: id,
                  id: id,
                  task: Task,
                  date: date,
                });
              }}>
              Add Task
            </button>
          </div>
        </div>
        <p className="section-title">Todo List</p>
        <div>
      {tasks.map((task) => {
        return (
          <div className="task-item" key={task.id}>
            <div className="task-content">
              <div>SI: <span>{task.id}</span></div>
              <div>Task: <span>{task.task}</span></div>
              <div>Added On: <span>{task.date}</span></div>
            </div>
            <div className="task-actions">
              <button
                    className="delete-btn"
                    onClick={() => {
                      deleteTask(task.id);
                    }}
                  >
                    Delete
                  </button>
            </div>
          </div>
        );
      })}
    </div>
            </div>
        </div>
    )
}