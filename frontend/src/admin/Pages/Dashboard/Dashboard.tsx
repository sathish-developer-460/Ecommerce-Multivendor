import React, { useEffect } from "react";
import AdminDrawerList from "../../components/AdminDrawerList";
import AdminRoutes from "../../Routes/AdminRoutes";
import { useDispatch } from "react-redux";
import { fetchHomeCategories } from "../../../ReduxToolkit/Admin/AdminSlice";

const AdminDashboard = () => {
    const toggleDrawer = () => { }
    const dispatch = useDispatch();

    useEffect(()=>{
        dispatch(fetchHomeCategories())
    }, [])

    return (
        <div className="lg:flex lg:h-[90vh]">
            <section className="hidden lg:block h-full">
                <AdminDrawerList toggleDrawer={toggleDrawer} />
            </section>
            <section className="p-10 w-full lg:w-[80%] overflow-y-auto">
                <AdminRoutes />
            </section>
        </div>
    )
}
export default AdminDashboard;