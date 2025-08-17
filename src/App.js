import { Routes, Route } from 'react-router-dom';
import Login from './pages/login';
import Index from './pages/Protect/index';
function App() {
  return (
    <div className="App">
      <Routes>
        <Route path="/loginSafe" element={<Login />} />
        <Route path="*" element={<Index />} />
      </Routes>
    </div>
  );
}

export default App;
