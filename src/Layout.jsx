import Header from "./components/Header/Header";
import Footer from "./components/Footer/Footer";
import { Outlet } from "react-router-dom";
function Layout() {
    return (
        <div className="website-layout">
            <Header />
            <main className="website-content">
                <Outlet />
            </main>
            <Footer />
        </div>
    );
}
export default Layout;