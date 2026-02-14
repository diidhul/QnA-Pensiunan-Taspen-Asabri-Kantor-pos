import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";
import SplashScreen from "./pages/SplashScreen";
import MainPage from "./pages/MainPage";

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<SplashScreen />} />
        <Route path="/home" element={<MainPage />} />
      </Routes>
    </Router>
  );
}

export default App;
