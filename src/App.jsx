import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import { ThemeProvider } from './context/ThemeContext';
import { ProgressProvider } from './context/ProgressContext';
import Navbar from './components/Layout/Navbar';
import Footer from './components/Layout/Footer';
import Home from './pages/Home';
import Timeline from './pages/Timeline';
import VoteGuide from './pages/VoteGuide';
import Eligibility from './pages/Eligibility';
import Quiz from './pages/Quiz';
import PollingMap from './pages/PollingMap';
import Chat from './pages/Chat';

function App() {
  return (
    <BrowserRouter>
      <ThemeProvider>
        <AuthProvider>
          <ProgressProvider>
            <Navbar />
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/timeline" element={<Timeline />} />
              <Route path="/vote-guide" element={<VoteGuide />} />
              <Route path="/eligibility" element={<Eligibility />} />
              <Route path="/quiz" element={<Quiz />} />
              <Route path="/map" element={<PollingMap />} />
              <Route path="/chat" element={<Chat />} />
            </Routes>
            <Footer />
          </ProgressProvider>
        </AuthProvider>
      </ThemeProvider>
    </BrowserRouter>
  );
}

export default App;
