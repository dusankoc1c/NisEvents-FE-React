import { Outlet } from "react-router";
import { SiteNav } from './SiteNav.jsx';
import { SiteFooter } from './SiteFooter.jsx';
import '../styles/site-layout.css';

export const PublicLayout = () => {
    return (
        <div className="site">
            <SiteNav/>
            <main className="site-main">
                <Outlet/>
            </main>
            <SiteFooter/>
        </div>
    )
}