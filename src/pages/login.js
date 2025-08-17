const Login = () => {
    return (
        <div className="container flex justify-center items-center min-w-full h-screen">
            <form className="max-w-500 w-full bg-white p-6 rounded-lg shadow-md space-y-4" onSubmit={(e) => { e.preventDefault(); }}>
                <div><h1 className="text-center text-4xl py-5">Admin Login</h1></div>
                <div>
                    <label className="block text-gray-700 font-semibold mb-1">Username</label>
                    <input
                        type="username"
                        placeholder="Enter admin username"
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                </div>

                <div>
                    <label className="block text-gray-700 font-semibold mb-1">Password</label>
                    <input
                        type="password"
                        placeholder="Enter your password"
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                </div>
                <div>
                    <label className="block text-gray-700 font-semibold mb-1">Role</label>
                    <select id="loginRole" className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500">
                        <option id="admin">Admin</option>
                        <option id="manager">Manager</option>
                        <option id="team-leader">Team Leader</option>
                        <option id="employee">Employee</option>
                    </select>
                </div>
                <div className="flex gap-2">
                    <input type="checkbox" />
                    <label className="block text-gray-700 font-semibold mb-1">Remember login</label>
                </div>

                <button
                    type="submit"
                    className="w-full bg-blue-600 text-white font-semibold py-2 px-4 rounded-lg hover:bg-blue-700 transition-colors"
                >
                    Login
                </button>
            </form >
        </div>
    )
}

export default Login;