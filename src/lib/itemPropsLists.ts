import type { ItemProps } from "../components/GridView.tsx";

const skillsList: ItemProps[] = [
    {
        buttons: [
            {
                href: "/projects?filter=typescript",
                newtab: false,
                text: "Projects",
            },
        ],
        name: "Typescript",
    },
    {
        buttons: [
            { href: "/projects?filter=java", newtab: false, text: "Projects" },
        ],
        name: "Java",
    },
    {
        buttons: [
            { href: "/projects?filter=nix", newtab: false, text: "Projects" },
        ],
        name: "Nix",
    },
    {
        buttons: [
            {
                href: "/projects?filter=javascript",
                newtab: false,
                text: "Projects",
            },
        ],
        name: "Javascript",
    },
    {
        buttons: [
            { href: "/projects?filter=rust", newtab: false, text: "Projects" },
        ],
        name: "Rust",
    },
    {
        buttons: [
            {
                href: "/projects?filter=python",
                newtab: false,
                text: "Projects",
            },
        ],
        name: "Python",
    },
    {
        buttons: [
            { href: "/projects?filter=c", newtab: false, text: "Projects" },
        ],
        name: "C",
    },
    {
        buttons: [
            { href: "/projects?filter=go", newtab: false, text: "Projects" },
        ],
        name: "Go",
    },
];

const experienceList: ItemProps[] = [
    {
        buttons: [
            { href: "https://www.nordicsemi.com/About-us", text: "Website" },
        ],
        description:
            "Frontend developer intern, Jun–Aug 2026; part-time since — building cloud-driven firmware and configuration delivery tools for nRF Connect for desktop",
        name: "Nordic Semiconductors",
    },
    {
        buttons: [{ href: "https://www.teknologiskolen.dk/", text: "Website" }],
        description:
            "Assistant instructor 2024, 2025 — taught kids programming with Raspberry Pi Pico and MicroPython",
        name: "Teknologiskolen Robot Camp, SDU",
    },
    {
        buttons: [
            {
                href: "https://www.ntnu.no/skolelab/bolgeloypa",
                text: "Website",
            },
        ],
        description:
            "Instructor January 2026 — taught wave physics to high school students through hands-on lab activities",
        name: "Bølgeløypa Skolelaboratoriet, NTNU",
    },
];

export { skillsList, experienceList };
