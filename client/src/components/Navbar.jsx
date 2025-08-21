import { useNavigate } from "react-router-dom"

export default function Navbar(){
    const navigate = useNavigate();
    const handleClick = ()=>{
        navigate('/cart');
    }
    return(
        <div>
            <header className="flex items-center justify-between px-8 py-5 border-b border-neutral-800">
                    <h1 className="text-2xl font-bold tracking-wide">ToyCarz</h1>
                    <nav className="space-x-6">
                    <a href="#" className="hover:text-white transition">Home</a>
                    <a href="#" className="hover:text-white transition">Shop</a>
                    <a href="#" className="hover:text-white transition">About</a>
                    <a href="#" className="hover:text-white transition">Contact</a>
                    </nav>
                    <button onClick={handleClick} className="ml-6 px-4 py-2 bg-indigo-600 hover:bg-indigo-500 rounded-lg text-sm">
                    Cart (0)
                    </button>
            </header>
        </div>
    )
}