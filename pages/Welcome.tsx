import { Link } from "react-router"

export default function Welcome()
{
        return(
                <>
                        <div className="absolute inset-0 bg-[url('/welcomebg.jpg')] bg-center bg-cover blur-xs z-1"></div>
                        <div className="absolute inset-0 bg-cover bg-center bg-white z-0"></div>
                        <div className="absolute inset-0 min-h-screen min-w-screen flex justify-center z-2">
                                <img src="/pokemonlogo.png" alt="" className="absolute mt-30 w-70 sm:w-56 md:w-72 lg:w-80"/>
                                <Link to="/" className="absolute mt-67 ">
                                        <div className="
                                        bg-white 
                                        p-3 
                                        rounded-lg 
                                        shadow-xl/60 
                                        font-bold
                                        hover:bg-gray-300
                                        transition-colors">Entrar</div>
                                </Link>
                        </div>
                </>
        )
}