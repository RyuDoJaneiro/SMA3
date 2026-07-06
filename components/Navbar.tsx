import { useState } from "react";
import { Link } from "react-router-dom";

export default function Navbar() {
    const [open, setOpen] = useState(false);

    return (
        <>
            <div className="absolute top-7 text-3xl text-white p-2 rounded-xl hover:text-red-400 transition-colors">
                <button
                onClick={() => setOpen(true)}
                >
                    ☰
                </button>
            </div>

            <div
                onClick={() => setOpen(false)}
                className={`fixed inset-0 bg-red/50 z-40 transition-opacity duration-300
                    ${open ? "opacity-100 visible" : "opacity-0 invisible"}`}
            />

            <aside
                className={`
                    fixed top-0 left-0
                    h-screen w-72
                    bg-red-900 text-white
                    z-50
                    shadow-xl/60
                    transform transition-transform duration-300 ease-in-out
                    ${open ? "translate-x-0" : "-translate-x-full"}
                `}
            >
                <button
                    onClick={() => setOpen(false)}
                    className="absolute top-5 right-5 text-2xl hover:text-red-400 transition-colors"
                >
                    ✕
                </button>

                <nav className="flex flex-col mt-20 space-y-6 px-6 text-xl">
                    <Link
                        to="/"
                        onClick={() => setOpen(false)}
                        className="hover:text-red-400 transition-colors"
                    >
                        Inicio
                    </Link>

                    <Link
                        to="/1"
                        onClick={() => setOpen(false)}
                        className="hover:text-red-400 transition-colors"
                    >
                        Blog1
                    </Link>
                </nav>
            </aside>
        </>
    );
}