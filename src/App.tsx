import { BrowserRouter, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar.tsx";
import Home from "./pages/Home";
import About from "./pages/About";
import Projects from "./pages/Projects.tsx";
import Footer from "./components/Footer.tsx";

const navLeft = [
    {
        text: "Home",
        href: "/",
        newtab: false,
    },
    {
        text: "Projects",
        href: "/projects",
        newtab: false,
    },
    {
        text: "About",
        href: "/about",
        newtab: false,
    },
];

const navCenter: never[] = [];

const navRight = [
    {
        text: "github",
        href: "https://github.com/sofushl",
    },
];

const footerAbout = `Sofus H. Lind
MSc Computer Science, NTNU Trondheim`;

const footerLists = [
    {
        heading: "Connect",
        items: [
            {
                text: "Contact",
                href: "/about#contact",
                button: false,
                newtab: false,
            },
            {
                text: "Github",
                href: "https://github.com/sofushl",
                button: false,
                newtab: true,
            },
            {
                text: "Linkedin",
                href: "https://linkedin.com/sofuslind",
                button: false,
                newtab: true,
            },
        ],
    },
    {
        heading: "AbaCord",
        items: [
            {
                text: "Abakus",
                href: "https://abakus.no/interest-groups/279",
                button: false,
                newtab: true,
            },
            {
                text: "Github",
                href: "https://github.com/AbaCord",
                button: false,
                newtab: true,
            },
            {
                text: "Discord",
                href: "https://discord.gg/SdnuAUS63K",
                button: false,
                newtab: true,
            },
        ],
    },
];

const homeElement = <Home />;
const projectsElement = <Projects />;
const aboutElement = <About />;

export default function App() {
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
