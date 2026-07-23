import React, { useContext } from "react";
import { useNavigate } from "react-router-dom";
import { UserContext } from "../../context/UserContext";
import { SIDE_MENU_DATA } from "../../utils/data";
import { BASE_URL } from "../../utils/apiPaths";

const SideMenu = ({ activeMenu }) => {
    const { user, clearUser } = useContext(UserContext);
    const navigate = useNavigate();

    const handleClick = (route) => {
        if (route === "logout") {
            handleLogout();
            return;
        }
        navigate(route);
    };

    const handleLogout = () => {
        localStorage.clear();
        clearUser();
        navigate("/login");
    };

    return (
        <div className="w-64 h-[calc(100vh-61px)] bg-white border-r border-gray-200/50 p-5 sticky top-[61px] z-20">
            <div className="flex flex-col items-center justify-center gap-3 mt-3 mb-7">
                <div className="w-20 h-20 flex items-center justify-center rounded-full bg-slate-400 text-white text-xl font-medium">
                    {user?.profileImageUrl ? (
                        <img
                            src={`${BASE_URL}${user.profileImageUrl}`}
                            alt="Profile"
                            className="w-20 h-20 rounded-full object-cover"
                        />
                    ) : (
                        user?.fullName?.charAt(0)?.toUpperCase() || "U"
                    )}
                </div>
                <h5 className="text-gray-950 font-medium leading-6">
                    {user?.fullName || ""}
                </h5>
            </div>

            {SIDE_MENU_DATA.map((item) => (
                <button
                    key={item.id}
                    className={`w-full flex items-center gap-4 text-[15px] py-3 px-6 rounded-full mb-3 transition-colors
            ${activeMenu === item.label
                            ? "text-white bg-primary font-medium"
                            : "text-gray-700 hover:bg-gray-50"
                        }`}
                    onClick={() => handleClick(item.path)}
                >
                    <item.icon className="text-xl" />
                    {item.label}
                </button>
            ))}
        </div>
    );
};

export default SideMenu;