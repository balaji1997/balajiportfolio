import Header from "./Header";
import InfoTile from "./InfoTile";
import About from "./About";
import Work from "./Work";
import Contact from "./Contact";
import Footer from "./footer";

export default function HomePage() {
    return <div className="w-full h-screen">
        <Header/>
        <InfoTile/>
        <About/>
        <Work/>
        <Contact/>
        <Footer/>
    </div>
}