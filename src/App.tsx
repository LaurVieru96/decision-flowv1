import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { DecisionProvider } from './context/DecisionContext';
import { Layout } from './components/layout/Layout';
import { Landing } from './pages/Landing';
import { Playground } from './pages/Playground';
import { Models } from './pages/Models';
import { Journal } from './pages/Journal';
import { About } from './pages/About';
import './index.css';

function App() {
  return (
    <DecisionProvider>
      <BrowserRouter>
        <Layout>
          <Routes>
            <Route path="/" element={<Landing />} />
            <Route path="/playground" element={<Playground />} />
            <Route path="/models" element={<Models />} />
            <Route path="/journal" element={<Journal />} />
            <Route path="/about" element={<About />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </Layout>
      </BrowserRouter>
    </DecisionProvider>
  );
}

export default App;
