import './index.css'

import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { Provider } from 'react-redux'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import { App } from './App.tsx'
import { store } from './store.ts'
import Home from './pages/home.tsx'
import History from './pages/history.tsx'
import Profile from './pages/profile.tsx'
import Login from './pages/login.tsx'
import SimpleBet from './pages/simple-bet.tsx'
import PrivateRoute from './services/private-route.tsx'
import PublicOnlyRoute from './services/public-route.tsx'
import './i18n.ts'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <Provider store={store}>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<App />}>
            <Route index element={<Home />} />
            <Route path="login" element={
              <PublicOnlyRoute>
                <Login />
              </PublicOnlyRoute>
            } />
            <Route element={<PrivateRoute />}>
              <Route path="history" element={<History />} />
              <Route path="profile" element={<Profile />} />
              <Route path="simple-bet" element={<SimpleBet />} />
            </Route>
          </Route>
        </Routes>
      </BrowserRouter>
    </Provider>
  </StrictMode>,
)


