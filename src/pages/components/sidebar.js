import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { IoIosExit, IoIosAddCircle, IoMdAnalytics } from "react-icons/io";

import { FaChevronDown, FaChevronRight, FaHome, FaBoxes, FaBox, FaAngleDoubleRight, FaClipboardList, FaBoxOpen, FaShapes, FaTags } from "react-icons/fa";
const Sidebar = ({ setSidebar, isOpen }) => {
    const navigation = useNavigate();
    const [openMenu, setOpenMenu] = useState(null);
    const [nestedOpen, setNestedOpen] = useState(null);

    const handleMenuClick = (menuName) => {
        if (!isOpen) {
            setSidebar(true);
            setOpenMenu(menuName);
        } else {
            setOpenMenu(openMenu === menuName ? null : menuName);
        }
    };

    const handleNestedClick = (nestedName) => {
        setNestedOpen(nestedOpen === nestedName ? null : nestedName);
    };
    return (
        <div className={`bg-gray-800 text-white fixed h-screen transition-all duration-300 ease-in-out ${isOpen ? "w-64" : "w-16"}`}>
            <div className="">
                {/* Logo */}
                <div className={`bg-white min-w-full text-gray-800 flex items-center ${isOpen ? "justify-between p-5" : "justify-center py-5"} text-2xl border-b-2 border-gray-200 border-gray-700`}>
                    <div className={`block font-bold font-2xl text-nowrap`}>
                        {isOpen ? (<div className="flex gap-2"><img src="https://res.cloudinary.com/dvtobwp22/image/upload/v1755073247/logo_u1e5vc.png" width={30} height={30} alt="logo" />My App</div>) : (<img src="https://res.cloudinary.com/dvtobwp22/image/upload/v1755073247/logo_u1e5vc.png" width={30} height={30} alt="logo" />)}
                    </div>
                </div>
                {/* navbar */}
                <div className="overflow-x-scroll relative Scrollbar h-[82.7vh]">

                    <div className={`bg-gray-800  text-white p-3 transition-all duration-300 ${isOpen ? "w-64" : "w-16"}`}>
                        {/* Dashboard */}
                        <div
                            className="flex items-center gap-3 transition-all duration-300 ease-in-out cursor-pointer p-2 rounded hover:bg-gray-700"
                            onClick={() => navigation("/welcome")}
                        >
                            <FaHome />
                            {isOpen && <span>Dashboard</span>}
                        </div>
                        {/* Products Dropdown */}
                        <div>
                            <div
                                className="flex justify-between items-center transition-all duration-300 ease-in-out cursor-pointer p-2 rounded hover:bg-gray-700"
                                onClick={() => handleMenuClick("products")}
                            >
                                <div className="flex items-center gap-3">
                                    <FaBoxes />
                                    {isOpen && <span>Products</span>}
                                </div>

                                {isOpen &&
                                    (openMenu === "products" ? <FaChevronDown /> : <FaChevronRight />)}
                            </div>

                            {/* Dropdown items */}
                            {isOpen && openMenu === "products" && (
                                <div className="pl-6 space-y-1">
                                    <div className="cursor-pointer flex gap-3 items-center p-2 rounded hover:bg-gray-700" onClick={() => navigation("/products")}><FaShapes />{isOpen && <span>Products</span>}</div>
                                    <div className="cursor-pointer flex gap-3 items-center p-2 rounded hover:bg-gray-700" onClick={() => navigation("/categories")}><FaBox />{isOpen && <span>Categories</span>}</div>
                                    <div className="cursor-pointer flex gap-3 items-center p-2 rounded hover:bg-gray-700" onClick={() => navigation("/brands")}><FaTags />{isOpen && <span>Brands</span>}</div>
                                    <div className="cursor-pointer flex gap-3 items-center p-2 rounded hover:bg-gray-700" onClick={() => navigation("/units")}><FaShapes />{isOpen && <span>Units</span>}</div>
                                    <div className="cursor-pointer flex gap-3 items-center p-2 rounded hover:bg-blue-100 hover:text-gray-700" onClick={() => navigation("/add-product")}><IoIosAddCircle />{isOpen && <span>Add Product</span>}</div>
                                    <div className="cursor-pointer flex gap-3 items-center p-2 rounded hover:bg-blue-100 hover:text-gray-700" onClick={() => navigation("/add-categories")}><IoIosAddCircle />{isOpen && <span>Add Category</span>}</div>
                                    <div className="cursor-pointer flex gap-3 items-center p-2 rounded hover:bg-blue-100 hover:text-gray-700" onClick={() => navigation("/add-brands")}><IoIosAddCircle />{isOpen && <span>Add Brand</span>}</div>
                                    <div className="cursor-pointer flex gap-3 items-center p-2 rounded hover:bg-gray-700" onClick={() => navigation("/restock")}><IoMdAnalytics />{isOpen && <span>Restock Products</span>}</div>
                                </div>
                            )}
                        </div>

                        {/* Orders */}
                        <div
                            className="flex items-center gap-3 cursor-pointer p-2 rounded hover:bg-gray-700"
                            onClick={() => alert("Go to Orders")}
                        >
                            <FaBox />
                            {isOpen && <span>Orders</span>}
                        </div>
                        {/* Test */}
                        <div
                            className="flex items-center gap-3 cursor-pointer p-2 rounded hover:bg-gray-700"
                            onClick={() => navigation("/test")}
                        >
                            <FaBox />
                            {isOpen && <span>Test Case</span>}
                        </div>
                    </div>
                    <div className={`bg-gray-800  text-white p-3 transition-all duration-300 ${isOpen ? "w-64" : "w-16"}`}>
                        {/* Products Marketing */}
                        <div>
                            <div
                                className="flex justify-between items-center transition-all duration-300 ease-in-out cursor-pointer p-2 rounded hover:bg-gray-700"
                                onClick={() => handleMenuClick("markiting")}
                            >
                                <div className="flex items-center gap-3">
                                    <FaBoxes />
                                    {isOpen && <span>Markiting</span>}
                                </div>

                                {isOpen &&
                                    (openMenu === "markiting" ? <FaChevronDown /> : <FaChevronRight />)}
                            </div>

                            {/* Dropdown items */}
                            {isOpen && openMenu === "markiting" && (
                                <div className="pl-6 space-y-1">
                                    <div className="cursor-pointer flex gap-3 items-center p-2 rounded hover:bg-gray-700" onClick={() => navigation("")}><FaShapes />{isOpen && <span>SEO</span>}</div>
                                    <div className="cursor-pointer flex gap-3 items-center p-2 rounded hover:bg-gray-700" onClick={() => navigation("")}><IoIosAddCircle />{isOpen && <span>Blogs</span>}</div>
                                    <div className="cursor-pointer flex gap-3 items-center p-2 rounded hover:bg-gray-700" onClick={() => navigation("")}><IoMdAnalytics />{isOpen && <span>Campain</span>}</div>
                                    <div className="cursor-pointer flex gap-3 items-center p-2 rounded hover:bg-gray-700" onClick={() => navigation("")}><IoMdAnalytics />{isOpen && <span>Promotional</span>}</div>
                                    <div>
                                        <div
                                            className="flex justify-between transition-all duration-300 ease-in-out  items-center cursor-pointer p-2 rounded hover:bg-gray-700"
                                            onClick={() => handleNestedClick("coupan-vouchar")}
                                        >
                                            <div className="flex items-center gap-3">
                                                <FaClipboardList />
                                                {isOpen && <span>Coupans & Vouchars</span>}
                                            </div>
                                            {isOpen &&
                                                (nestedOpen === "coupan-vouchar" ? (
                                                    <FaChevronDown />
                                                ) : (
                                                    <FaChevronRight />
                                                ))}
                                        </div>

                                        {isOpen && nestedOpen === "coupan-vouchar" && (
                                            <div className="pl-6 space-y-1">
                                                <div className="cursor-pointer flex gap-3 items-center p-2 rounded hover:bg-gray-700">
                                                    <FaAngleDoubleRight />{isOpen && <span>All</span>}
                                                </div>
                                                <div className="cursor-pointer flex gap-3 items-center p-2 rounded hover:bg-gray-700">
                                                    <FaAngleDoubleRight />{isOpen && <span>Coupans</span>}
                                                </div>
                                                <div className="cursor-pointer flex gap-3 items-center p-2 rounded hover:bg-gray-700">
                                                    <FaAngleDoubleRight />{isOpen && <span>Vouchars</span>}
                                                </div>
                                                <div className="cursor-pointer flex gap-3 items-center p-2 rounded hover:bg-gray-700">
                                                    <FaAngleDoubleRight />{isOpen && <span>Gifts</span>}
                                                </div>
                                            </div>
                                        )}
                                    </div>
                                </div>
                            )}
                        </div>
                    </div>
                    {/* Logout */}
                    <div className={`fixed transition-all duration-300 ${isOpen ? "w-[255px]" : "w-[64px]"} flex items-center gap-2 p-4 bottom-0 bg-blue-600`}>

                        <span className="text-2xl"><IoIosExit /></span>{isOpen ? (<div>Logout</div>) : ""}
                    </div>
                </div>

            </div>

        </div>
    )
}

export default Sidebar;