import { FaArrowDown } from "react-icons/fa";
import React, { useRef, useState, useEffect } from "react";
function Signup() {
    const formRef = useRef(null);
    const [showIndicator, setShowIndicator] = useState(false);
    const handleScroll = () => {
        const el = formRef.current;
        if (!el) return;

        const isScrollable = el.scrollHeight > el.clientHeight;
        const isAtBottom = el.scrollTop + el.clientHeight >= el.scrollHeight - 1; // threshold

        setShowIndicator(isScrollable && !isAtBottom);
    };
    useEffect(() => {
        handleScroll();
    }, []);
    return (
        <div className="container flex justify-center min-w-full h-screen">
            <form
                ref={formRef}
                onScroll={handleScroll}
                className="max-w-800 w-full bg-white px-8 sm:px-12 max-h-[90vh] overflow-scroll scrollbar-y-hidden m-auto rounded-lg shadow-md space-y-4"
                onSubmit={(e) => {
                    e.preventDefault();
                }}>
                <div><h1 className="text-center text-2xl py-5">Employee Registration Form</h1></div>
                <div className="grid grid-cols-1 sm:grid-cols-2 sm:gap-2">
                    <div>
                        <label className="block text-gray-700 font-semibold mb-1">First Name</label>
                        <input
                            type="text"
                            placeholder="Enter First Name"
                            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                        />
                    </div>
                    <div>
                        <label className="block text-gray-700 font-semibold mb-1">Last Name</label>
                        <input
                            type="text"
                            placeholder="Enter Last Name"
                            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                        />
                    </div>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 sm:gap-2">
                    <div>
                        <label className="block text-gray-700 font-semibold mb-1">Gender</label>
                        <select id="userGender" className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500">
                            <option value="male">Male</option>
                            <option value="female">Female</option>
                            <option value="tgender">Transgender</option>
                            <option value="other">other</option>
                        </select>
                    </div>
                    <div>
                        <label className="block text-gray-700 font-semibold mb-1">DOB</label>
                        <input
                            type="date"
                            placeholder="Enter Last Name"
                            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                        />
                    </div>
                </div>
                <div>
                    <label className="block text-gray-700 font-semibold mb-1">Phone N<span className="inline-block sm:hidden">o.</span><span className="hidden sm:inline-block">umber</span></label>
                    <input
                        type="number" max={99999999999} min={0}
                        placeholder="Enter Phone Number"
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                </div>
                <div>
                    <label className="block text-gray-700 font-semibold mb-1">Email</label>
                    <input
                        type="email"
                        placeholder="Enter Email"
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                </div>
                <div>
                    <div className="block text-gray-700 font-bold mb-1">Address</div>
                    <div>
                        <label className="block text-gray-700 font-semibold mb-1">Current Address</label>
                        <textarea
                            placeholder="User current Address"
                            className="w-full resize-none px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"></textarea>
                        <label className="block text-gray-700 mb-1">Permanent Address</label>
                        <textarea
                            placeholder="User Permanent Address"
                            className="w-full resize-none px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"></textarea>
                    </div>
                </div>
                <div className="flex items-center my-4">
                    <hr className="flex-grow border-gray-300" />
                    <span className="px-3 text-gray-500 text-sm">Login Details</span>
                    <hr className="flex-grow border-gray-300" />
                </div>
                <div>
                    <label className="block text-gray-700 font-semibold mb-1">Access Role</label>
                    <select id="accessRole" className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500">
                        <option id="admin">Admin</option>
                        <option id="manager">Manager</option>
                        <option id="team-leader">Team Leader</option>
                        <option id="employee">Employee</option>
                    </select>
                </div>

                <div className="flex gap-2">
                    <input type="checkbox" />
                    <label className="block text-gray-700 font-semibold mb-1">Conform create login</label>
                </div>

                <button
                    type="submit"
                    className="w-full bg-green-600 text-white font-semibold py-2 px-4 rounded-lg hover:bg-blue-700 transition-colors"
                >
                    Create new login
                </button>
            </form >
            {showIndicator && (
                <div className="ScrollIndicator absolute rounded bg-white shadow bottom-2 left-1/2 transform -translate-x-1/2 bg-white bg-opacity-80 rounded-full p-1 shadow-md pointer-events-none">
                    <FaArrowDown className="scrollIndicator-icon text-gray-600 animate-bounce" />
                </div>
            )}
        </div>
    )
}

export default Signup;