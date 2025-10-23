import {createBrowserRouter, RouterProvider} from 'react-router-dom'
import './App.css'
import InitialPage from './pages/InitialPage';
import LoginPage from './pages/LoginPage';
function App() {
  const router = createBrowserRouter([
    {
      path:'/',
      element: <InitialPage/>
    },
    {
      path:'/login',
      element: <LoginPage/>
    },
    {
      path:'*',
      element:(
        <div className="text-white text-center text-2xl">
          404 - Page Not Found
        </div>
      )
    }
  ])
  return (
    <>
      <RouterProvider router={router}/>
    </>
  )
}

export default App;
