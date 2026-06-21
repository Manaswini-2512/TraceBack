import { BrowserRouter, Routes, Route } from "react-router-dom";

import Landing from "./pages/Landing";
import Analyze from "./pages/Analyze";
import DNA from "./pages/DNA";
import LearningGraph from "./pages/LearningGraph";
import VisualExplorer from "./pages/VisualExplorer";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Landing />} />
        <Route path="/analyze" element={<Analyze />} />
        <Route path="/dna" element={<DNA />} />
        <Route path="/graph" element={<LearningGraph />} />
        <Route path="/visuals" element={<VisualExplorer />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;