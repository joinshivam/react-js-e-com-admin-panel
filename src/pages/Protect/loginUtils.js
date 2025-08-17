import { Link } from "react-router-dom";
function NewUtils() {
    return (
        <div className="flex flex-col gap-5">
            <h2 className="text-gray-700 text-2xl font-bold">Help Utils</h2>
            <Link to="/new-access" class="btn bg-blue-500 text-white p-2 rounded">New Employee Login</Link>
            <Link to="/ft-user-password" class="btn bg-red-500 text-white p-2 rounded">Forget Password</Link>
            <Link to="/ft-username" class="btn bg-gray-500 text-white p-2 rounded">Forget Username</Link>
            <Link to="/ft-help-report" class="btn bg-orange-500 text-white p-2 rounded">Help/bug report</Link>
        </div>
    )
}

export default NewUtils;