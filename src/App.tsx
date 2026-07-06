import { BrowserRouter, Routes, Route } from "react-router-dom";

import Header from "../components/Header.tsx";
import Welcome from "../pages/Welcome.tsx";
import Footer from "../components/Footer.tsx";
import Home from "../pages/Home";
import Blog1 from "../pages/Blog1.tsx"

function App() {
    return (
        <BrowserRouter>
            <div className="min-w-screen min-h-screen flex flex-col bg-cover bg-center bg-no-repeat  
            bg-[url('/mainbg.jpg')]">
                <div className="absolute inset-0 bg-black/50 -z-10"></div>
                <Header />
                <main className="flex-1">
                    <Routes>
                        <Route path="/welcome" element={<Welcome />} />
                        <Route path="/" element={<Home />} />
                        <Route path="/1" element={<Blog1 />} />
                    </Routes>
                </main>
                <Footer />
            </div>
        </BrowserRouter>
    );
}

export default App;
