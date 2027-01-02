import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { BrowserRouter } from 'react-router-dom'
import ReactDOM from "react-dom/client";
import {Provider} from "react-redux"
import store from "./redux/store.js"


console.log("BASE:", import.meta.env.BASE_URL)
console.log("PATH:", window.location.pathname)

createRoot(document.getElementById('root')).render(
  <Provider store={store}>
    <BrowserRouter  basename="/ShopSphere">
      <App />
    </BrowserRouter>
  </Provider>
  
)
