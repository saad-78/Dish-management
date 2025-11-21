// src/App.js
import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { io } from 'socket.io-client';

const api = axios.create({ baseURL: 'http://localhost:5000/api' });
const socket = io('http://localhost:5000');

function App() {
  const [dishes, setDishes] = useState([]);

  // Fetch dishes on mount
  useEffect(() => {
    api.get('/dishes').then(res => setDishes(res.data));
    socket.on('dishUpdated', updatedDish => {
      setDishes(dishes =>
        dishes.map(dish =>
          dish.dishId === updatedDish.dishId ? updatedDish : dish
        )
      );
    });
    return () => socket.off('dishUpdated');
  }, []);

  // Toggle publish status
  const togglePublish = async dishId => {
    const { data } = await api.patch(`/dishes/${dishId}/publish`);
    setDishes(dishes =>
      dishes.map(dish =>
        dish.dishId === dishId ? data : dish
      )
    );
  };

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col items-center py-10">
      <h1 className="text-3xl font-bold text-gray-900 mb-8">Dish Dashboard</h1>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 w-full max-w-4xl">
        {dishes.map(dish => (
          <div key={dish.dishId}
               className="rounded-xl bg-white shadow-lg flex flex-col items-center p-6 transition hover:scale-105">
            <img src={dish.imageUrl}
                 alt={dish.dishName}
                 className="w-32 h-32 object-cover rounded-full mb-4 border-4 border-gray-200" />
            <div className="font-semibold text-xl">{dish.dishName}</div>
            <div className={`mt-2 px-3 py-1 rounded-full text-sm font-medium ${dish.isPublished ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'}`}>
              {dish.isPublished ? 'Published' : 'Unpublished'}
            </div>
            <button
              className={`mt-4 px-5 py-2 rounded-lg font-semibold shadow transition active:scale-95 ${dish.isPublished
                ? 'bg-red-500 text-white hover:bg-red-600'
                : 'bg-green-500 text-white hover:bg-green-600'}`}
              onClick={() => togglePublish(dish.dishId)}>
              {dish.isPublished ? 'Unpublish' : 'Publish'}
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

export default App;
