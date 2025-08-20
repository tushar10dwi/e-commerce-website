export default function Footer(){
    return(
        <div>
            <footer className="mt-auto bg-neutral-950 border-t border-neutral-800 px-8 py-6 text-gray-500 text-sm">
            <div className="flex flex-col md:flex-row justify-between items-center">
                <p>&copy; {new Date().getFullYear()} ToyCarz. All rights reserved.</p>
                <div className="space-x-4 mt-4 md:mt-0">
                    <a href="#" className="hover:text-gray-300">Privacy</a>
                    <a href="#" className="hover:text-gray-300">Terms</a>
                </div>
            </div>
        </footer>
        </div>
    )
}