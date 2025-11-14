import React, { useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { useTodos } from '../../zustand/zustand';

const Info = () => {
  const { id } = useParams();
  const { singleTodo, getById } = useTodos((state) => state);

  useEffect(() => {
    if (id) {
      getById(id);
    }
  }, [id, getById]);

  if (!singleTodo) {
    return  <Link to="/">Назад</Link>;
  }

  return (
    <div>
      <h1>{singleTodo.name}</h1>
      <h2>{singleTodo.description || singleTodo.Description || 'Нет описания'}</h2>
      {singleTodo.images?.map((img) => (
        <img
          key={img.id}
          src={`https://to-dos-api.softclub.tj/images/${img.imageName}`}
          width={300}
          alt="Todo image"
        />
      ))}
      <Link to="/">go back</Link>
    </div>
  );
};

export default Info;