import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App.jsx'
import Message from './exercises/greeting.jsx'
import ToggleButton from './exercises/toggle.jsx'
import TitleUpdater from './exercises/titleUpdater.jsx';

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <App />
    <Message name="Leena" />
    <ToggleButton />
    <TitleUpdater />  {/* Add this line */}
  </React.StrictMode>
)
