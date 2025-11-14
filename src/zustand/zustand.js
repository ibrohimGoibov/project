import { create } from 'zustand';
import axios from 'axios'
export const useTodos = create((set, get) => ({
  data: [],
  getTodo: async () => {
    try {
      let res = await fetch("https://to-dos-api.softclub.tj/api/to-dos");
      let response = await res.json();
      console.log(response.data);
      set({ data: response.data });
    } catch (error) {
      console.error(error);
    }
  },
  getById: async (id) => {
    try {
      let res = await axios.get(`https://to-dos-api.softclub.tj/api/to-dos/${id}`);
      set({ singleTodo: res.data.data });
      console.log(res.data.data);
    } catch (error) {
      console.error(error);
    }
  },
  addImg: async (id, imgFile) => {
  try {
    const formData = new FormData();
    formData.append("Images", imgFile);
    const response = await axios.post(`https://to-dos-api.softclub.tj/api/to-dos/${id}/images`, formData, {
      headers: {
        'Content-Type': 'multipart/form-data', 
      },
    });
    console.log(response.data.data);
    await get().getTodo();
  } catch (error) {
    console.error(error);
  }
},
  deleteTodo: async (id) => {
    try {
        await axios.delete(`https://to-dos-api.softclub.tj/api/to-dos?id=${id}`)
        await get().getTodo();
    } catch (error) {
        console.error(error);
    }
  },
  deleteImg: async (id) => {
    try {
        await axios.delete(`https://to-dos-api.softclub.tj/api/to-dos/images/${id}`)
        await get().getTodo();
    } catch (error) {
        console.error(error);
    }
  },
  addTodo: async (formData) => {
    try {
      const response = await axios.post("https://to-dos-api.softclub.tj/api/to-dos", formData, {
        headers: {
          'Content-Type': 'multipart/form-data', 
        },
      });
      console.log('Todo added:', response.data.data);
      await get().getTodo();
    } catch (error) {
      console.error(error);
    }
  },
  addImg: async (id, imgFile) => {
    try {
        const formData = new FormData();
      formData.append("Images", imgFile);

      const response = await axios.post(`https://to-dos-api.softclub.tj/api/to-dos/${id}/images`, formData, {
        headers: {
          'Content-Type': 'multipart/form-data', 
        },
      });
      console.log(response.data.data);
      await get().getTodo();
    } catch (error) {
      console.error(error);
    }
  },

  
}));