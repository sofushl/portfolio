import { BrowserRouter, Route, Routes } from "react-router-dom";
import Navbar from "./components/Navbar.tsx";
import Home from "./pages/Home";
import About from "./pages/About";
import Projects from "./pages/Projects.tsx";
import Footer from "./components/Footer.tsx";

const navLeft = [
        {
            href: "/",
            newtab: false,
            text: "Home",
        },
        {
            href: "/projects",
            newtab: false,
            text: "Projects",
        },
        {
            href: "/about",
            newtab: false,
            text: "About",
        },
    ],
    navCenter: never[] = [],
    navRight = [
        {
            href: "https://github.com/sofushl",
            text: "github",
        },
    ],
    footerAbout = `Sofus H. Lind
MSc Computer Science, NTNU Trondheim`,
    footerLists = [
        {
            heading: "Connect",
            items: [
                {
                    button: false,
                    href: "/about#contact",
                    newtab: false,
                    text: "Contact",
                },
                {
                    button: false,
                    href: "https://github.com/sofushl",
                    newtab: true,
                    text: "Github",
                },
                {
                    button: false,
                    href: "https://linkedin.com/sofuslind",
                    newtab: true,
                    text: "Linkedin",
                },
            ],
        },
        {
            heading: "AbaCord",
            items: [
                {
                    button: false,
                    href: "https://abakus.no/interest-groups/279",
                    newtab: true,
                    text: "Abakus",
                },
                {
                    button: false,
                    href: "https://github.com/AbaCord",
                    newtab: true,
                    text: "Github",
                },
                {
                    button: false,
                    href: "https://discord.gg/SdnuAUS63K",
                    newtab: true,
                    text: "Discord",
                },
            ],
        },
    ],
    homeElement = <Home />,
    projectsElement = <Projects />,
    aboutElement = <About />;

export default function App(): React.JSX.Element {
    return (
        <BrowserRouter>
            <div className="flex-col min-h-screen flex">
                <Navbar left={navLeft} center={navCenter} right={navRight} />
                <Routes>
                    <Route path="/" element={homeElement} />
                    <Route path="/projects" element={projectsElement} />
                    <Route path="/about" element={aboutElement} />
                </Routes>
                <Footer
                    name="Sofus H. Lind"
                    about={footerAbout}
                    lists={footerLists}
                />
            </div>
        </BrowserRouter>
    );
}
