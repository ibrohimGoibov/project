import React from 'react'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import Home from './components/home/home'
import Layout from './layout/layout'
import About from './components/about/about'
import Info from './components/info/info'
const App = () => {
  const router = createBrowserRouter ([
    {
      path: '/',
      element: <Layout />,
      children: [
        {
          index: true,
          element: <Home />,
        },
        {
          path: "about",
          element: <About />,
        },
        {
          path: 'info/:id',
          element: <Info />
        }
      ],
    },
  ]);
  return (
    <div>
      <RouterProvider router={router} />
    </div>
  )
}

export default App