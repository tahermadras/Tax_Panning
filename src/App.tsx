import { Routes, Route } from 'react-router-dom';
import { Layout } from './Layout';
import Home from './Home';
import TaxPlanningServices from './TaxPlanningServices';

function App() {
  return (
    <Layout>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/services" element={<TaxPlanningServices />} />
      </Routes>
    </Layout>
  );
}

export default App;
