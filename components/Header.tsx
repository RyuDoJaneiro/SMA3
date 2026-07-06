import Navbar from "./Navbar";
import { Link } from "react-router";

export default function Header() {
    return (
        <header className="bg-red-700 text-white shadow-xl/20">
            <div className="max-w-7xl mx-auto px-6 h-16">
                <Navbar />
                <Link to="/welcome">
                    <img 
                    src="/pokemonlogo.png" 
                    alt=""
                    className="float-right w-50 m-5" 
                    />
                </Link>
            </div>
        </header>
    );
}