import React, { useEffect, useState } from 'react'
import { useTodos } from '../../zustand/zustand'
import { Link } from 'react-router-dom'

const Home = () => {
  const { data, getTodo, addImg, deleteTodo, deleteImg, addTodo } = useTodos((state) => state)

  const [name, setName] = useState('');
  const [desc, setDesc] = useState('');
  const [files, setFiles] = useState([]);
  const [selectImg, setSelectImg] = useState(null);

  const handleImageAdd = async (e) => {
    const file = e.target.files[0];

    setSelectImg(file);

    try {
      await addImg(todoId, file);
      e.target.value = '';
      setSelectImg(null);
    } catch (error) {
      console.error(error);
    }
  };

  const fileAdd = async () => {
    const formData = new FormData();
    formData.append("Name", name);
    formData.append("Description", desc);
    for (let i = 0; i < files.length; i++) {
      formData.append("Images", files[i]);
    }
    try {
      await addTodo(formData);
    } catch (error) {
      console.error(error);
    }
    setName('');
    setDesc('');
    setFiles([]);
  };

  const handleFileChange = (e) => {
    setFiles(Array.from(e.target.files));
  };

  useEffect(() => {
    getTodo()
  }, [])

  return (
    <div className='bg'>
        <form className='form' onSubmit={(e) => { e.preventDefault(); fileAdd(); }}>
      <input
        className='inp'
        type="text"
        value={name}
        onChange={(e) => setName(e.target.value)}
        placeholder="Todo Name"
      />
      <input
        className='inp'
        value={desc}
        onChange={(e) => setDesc(e.target.value)}
        placeholder="Description"
      />
      <input
        className='inp'
        type="file"
        multiple
        onChange={handleFileChange}
        accept="image/*"
      />
      <button type="submit" onClick={addTodo}>Add Todo</button>
    </form>
    <div className='flex'>
      {data.map((e) => (
          <div className='sd' key={e.id}>
          <h1>{e.name}</h1>
          <h2 style={{ color: e.isCompleted ? 'green' : 'red' }}>
            {e.isCompleted ? 'Active' : 'InActive'}
          </h2>
          <h3>{e.id}</h3>

          {e.images.map((img) => (
              <div className='fle'>
              <img
                src={`https://to-dos-api.softclub.tj/images/${img.imageName}`}
                width={300}
                alt=""
                />
              <input
        type="file"
        onChange={handleImageAdd(img.id)}
        />
              <button onClick={() => deleteImg(img.id)}>DeleteImg</button>
            </div>
          ))}
          <button onClick={() => deleteTodo(e.id)}>Delete</button>
          <Link to={`/info/${e.id}`}>
          <button>Info</button>
          </Link>
        </div>
      ))}
      </div>
    </div>
  )
}

export default Home
