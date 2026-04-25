import "@/App.css";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { Toaster } from "sonner";
import Layout from "@/components/Layout";
import Home from "@/pages/Home";
import ScanPatch from "@/pages/ScanPatch";
import Learn from "@/pages/Learn";
import FirstAid from "@/pages/FirstAid";
import InjectionSafety from "@/pages/InjectionSafety";
import Videos from "@/pages/Videos";
import Team from "@/pages/Team";
import QRPage from "@/pages/QRPage";

function App() {
  return (
    <div className="App">
      <Toaster position="top-center" richColors />
      <BrowserRouter>
        <Routes>
          <Route element={<Layout />}>
            <Route path="/" element={<Home />} />
            <Route path="/scan" element={<ScanPatch />} />
            <Route path="/learn" element={<Learn />} />
            <Route path="/first-aid" element={<FirstAid />} />
            <Route path="/injection-safety" element={<InjectionSafety />} />
            <Route path="/videos" element={<Videos />} />
            <Route path="/team" element={<Team />} />
            <Route path="/qr" element={<QRPage />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </div>
  );
}

export default App;
