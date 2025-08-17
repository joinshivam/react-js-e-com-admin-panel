import { Routes, Route } from "react-router-dom";
import Sidebar from "../components/sidebar";
import Header from "../components/header";
import { useState } from "react";
import Dashboard from "./routes/dashboard";
import Welcome from "./routes/welcome";
import Products from "./routes/product";
import AddProduct from "./routes/add-product";
import Categories from "./routes/categories";
import Brands from "./routes/brands";
import Units from "./routes/units";
import AddCatogries from "./routes/add-categories";
import AddBrands from "./routes/add-brands";
import LoginUtils from "./loginUtils";
import NewRegister from "./register";
// import ImageUploader from "./routes/Image";

function Index() {
    const [sidebarOpen, setSidebarOpen] = useState(false);
    return (
        <div className="flex h-screen">

            <Sidebar setSidebar={setSidebarOpen} isOpen={sidebarOpen} />
            <div className={`flex-1 transition-all duration-300 ml-${sidebarOpen ? 64 : 16}`}>
                <Header setSidebar={setSidebarOpen} isOpen={sidebarOpen} />
                <main className="pt-16 p-4 bg-gray-100 overflow-scroll Scrollbar mt-8 max-h-[95vh]">
                    <Routes>
                        <Route path="*" element={<Welcome />} />
                        <Route path="/welcome" element={<Welcome />} />
                        <Route path="/products" element={<Products />} />
                        <Route path="/categories" element={<Categories />} />
                        <Route path="/brands" element={<Brands />} />
                        <Route path="/units" element={<Units />} />
                        <Route path="/add-product" element={<AddProduct />} />
                        <Route path="/add-categories" element={<AddCatogries />} />
                        <Route path="/add-brands" element={<AddBrands />} />
                        <Route path="/login-access" element={<LoginUtils />} />
                        <Route path="/new-access" element={<NewRegister />} />
                        <Route path="/dashboard" element={<Dashboard />} />
                    </Routes>
                </main>
            </div>
        </div>
    );
}
export default Index;