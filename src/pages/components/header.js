import { useState } from "react";
import { Search } from "lucide-react";
import { FaBars, FaOutdent, FaIndent } from "react-icons/fa"
const Header = ({ setSidebar, isOpen }) => {
    const [query, setQuery] = useState("");
    const [results, setResults] = useState([]);

    const products = [
        "Home Decor Range",
        "Disney Princess Dress",
        "Laptop Bag",
        "Wireless Mouse",
        "Bluetooth Headphones"
    ];

    const handleSearch = (e) => {
        const value = e.target.value;
        setQuery(value);

        if (value.trim() === "") {
            setResults([]);
            return;
        }

        const filtered = products.filter((p) =>
            p.toLowerCase().includes(value.toLowerCase())
        );
        setResults(filtered);
    };
    return (
        <>
            <header className={`bg-white flex justify-between items-center text-nowrap gap-3 shadow p-4 fixed top-0 left-0 z-10 transition-all duration-300 
      ${isOpen ? "ml-64 w-[calc(100%-16rem)]" : "ml-16 w-[calc(100%-4rem)]"}`}>
                <div className="flex gap-3">
                    <button className="px-2 text-xl text-gray-600" onClick={() => setSidebar(!isOpen)}>{isOpen ? (<FaOutdent />) : (<FaIndent />)}</button>
                    <div className="relative w-96">
                        <input
                            type="text"
                            value={query}
                            onChange={handleSearch}
                            placeholder="Search products..."
                            className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400"
                        />

                        <Search className="absolute right-3 top-2.5 w-5 h-5 text-gray-400" />

                        {/* Search Results */}
                        {query && (
                            <div className="absolute bg-white border rounded-lg shadow-lg w-full mt-1 z-50">
                                {results.length > 0 ? (
                                    results.map((item, index) => (
                                        <div
                                            key={index}
                                            className="px-4 py-2 hover:bg-gray-100 cursor-pointer"
                                        >
                                            {item}
                                        </div>
                                    ))
                                ) : (
                                    <div className="px-4 py-2 text-gray-500">No results found</div>
                                )}
                            </div>
                        )}
                    </div>
                </div>
                <div className="header-action">
                    action
                </div>
            </header>
        </>);
}

export default Header;