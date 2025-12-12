import { create } from "zustand";
const taskStore = create((set) => ({
  tasks: [],
  addTask: (task) =>
    set((state) => 
        ({
             tasks: [...state.tasks, task]
         })),
         deleteTask: (id) =>
    set((state) => ({
      tasks: state.tasks.filter((t) => t.id !== id),
    })),
}));

export default taskStore;