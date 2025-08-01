import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './styles.css'
import { SitesApp } from './SitesApp'
import { BrowserRouter } from 'react-router'
import { Provider } from 'react-redux'
import { store } from './store/store'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    {/* navegacion por rutas */}
    <Provider store={store}>

    <BrowserRouter>
    <SitesApp />
    </BrowserRouter>

    </Provider>
  </StrictMode>,
)
