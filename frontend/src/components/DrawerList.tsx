import { Divider, ListItemIcon, ListItemText } from "@mui/material";
import React from "react";
import { useLocation, useNavigate } from "react-router-dom";

interface menuItem {
    name: string,
    path: string,
    icon: any,
    activeIcon: any
}
interface DrawerListProps {
    menu: menuItem[],
    menu2: menuItem[],
    toggleDrawer: () => void
}
const ACTIVE_BG = "#00927c"; 
const DrawerList = ({ menu, menu2, toggleDrawer }: DrawerListProps) => {
    const location = useLocation();
    const navigate = useNavigate();
    
    return (
        <div className="h-full">
            <div className="flex flex-col justify-between h-full w-[300px] border-r py-5">
                <div>
                    <div className="space-y-2">
                        {
                            menu.map((item: any, index: number) => (
                                <div 
                                onClick={() => navigate(item.path)} className="pr-9 cursor-pointer" key={index}>
                                 <div
                                        style={item.path === location.pathname ? { backgroundColor: ACTIVE_BG, color: "#fff" } : undefined} // CHANGE
                                        className={`${item.path === location.pathname ? "bg-primary-color text-white" : "text-primary-color"} flex items-center px-5 py-3 rounded-r-full`}>
                                        <ListItemIcon sx={{ color: "inherit" }}> {/* CHANGE */}
                                            {item.path === location.pathname ? item.activeIcon : item.icon}
                                        </ListItemIcon>
                                        <ListItemText primary={item.name} />
                                        </div>
                                </div>))
                        }
                    </div>

                <Divider />
<div className="space-y-2">
    {
        menu2.map((item: any, index: number) => (
            <div onClick={() => navigate(item.path)} className="pr-9 cursor-pointer" key={index}>
                <div
                    style={item.path === location.pathname ? { backgroundColor: ACTIVE_BG, color: "#fff" } : undefined} // CHANGE
                    className={`${item.path === location.pathname ? "bg-primary-color text-white" : "text-primary-color"} flex items-center px-5 py-3 rounded-r-full`}>
                    <ListItemIcon sx={{ color: "inherit" }}> {/* CHANGE */}
                        {item.path === location.pathname ? item.activeIcon : item.icon}
                    </ListItemIcon>
                    <ListItemText primary={item.name} />
                </div>
            </div>))
    }
</div>
                </div>

            </div>
        </div>
    )
}
export default DrawerList;