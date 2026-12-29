import { Outlet } from "react-router-dom";
import Navbar from "../components/homeComponents/Navbar";
import Footer from "../components/homeComponents/Footer";

export default function MainLayout() {
    return (
        <div className="app-layout">
            <Navbar />

            <main>
                <Outlet />
            </main>

            <Footer />
        </div>
    );
}