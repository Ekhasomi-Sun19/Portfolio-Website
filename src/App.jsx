import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import './App.css'
import './styles/Responsive.css'
import './styles/Theme.css'
import Home from './pages/Home';
import ContactForm from './pages/ContactForm';
import Registration from './pages/Registration'
import AgentProfile from './pages/AgentProfile'
import Blog from './pages/Blog'
import { ThemeProvider } from './context/ThemeContext';

function App() {
  return (
    <ThemeProvider>
      <Router>
        <div className="App">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/contact-form" element={<ContactForm />} />
            <Route path="/registration" element={<Registration />} />
            <Route path="/agent-profile" element={<AgentProfile />} />
            <Route path="/blog" element={<Blog />} />
            <Route path="/blog/:id" element={<Blog />} />
          </Routes>
        </div>
      </Router>
    </ThemeProvider>
  )
}

export default App;




