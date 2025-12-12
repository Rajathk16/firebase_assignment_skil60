import {create } from 'zustand';

export const User = create((set) => ({
    email: "",
    setemail:(email)=>set({email})
}));