import GridView from "../components/GridView.tsx";
import type { ItemProps } from "../components/GridView.tsx";
import Hero from "../components/Hero.tsx";
import staticProjectsData from "../../assets/projects.json";
import genProjectsData from "../../assets/generated/projects.json";
import { useCallback, useMemo, useState } from "react";
import Dropdown from "../components/Dropdown.tsx";
import { useSearchParams } from "react-router-dom";

const byName = new Map<string, ItemProps>(),
    generated: ItemProps[] = genProjectsData,
    overrides: ItemProps[] = staticProjectsData;
for (const p of [...generated, ...overrides]) {
    byName.set(p.name, { ...byName.get(p.name), ...p });
}
const projects = [...byName.values()],
    seen = new Map<string, number>();
projects
    .flatMap((p) => p.tags ?? [])
    .forEach((tag) => {
        const key = tag.toLowerCase();
        seen.set(key, (seen.get(key) ?? 0) + 1);
    });

const uniqueTags = [...seen.keys()]
    .filter((t) => {
        const val = seen.get(t);
        if (val) {
            return val > 1;
        }
        return false;
    })
    .sort((a, b) => a.length - b.length)
    .sort((a, b) => (seen.get(b) ?? 0) - (seen.get(a) ?? 0));

export default function Projects(): React.JSX.Element {
    const [searchParams, setSearchParams] = useSearchParams(),
        [filter, setFilter] = useState<string | null>(
            searchParams.get("filter"),
        ),
        handleSelect = useCallback(
            (param: string | null) => {
                setFilter(param);
                if (param) {
                    setSearchParams(`filter=${param}`);
                }
            },
            [setSearchParams, setFilter],
        ),
        filtered = useMemo(
            () =>
                projects.filter(
                    (p) => filter === null || p.tags?.includes(filter),
                ),
            [filter],
        );

    return (
        <div className="flex flex-col ">
            <div className="flex-1">
                <Hero name="Project Overview" tagline="" />
            </div>
            <div className="flex-1">
                <div className="flex pb-4 px-10">
                    {" "}
                    <div className="grow" />{" "}
                    <Dropdown
                        display="Filter"
                        values={uniqueTags}
                        onSelect={handleSelect}
                    />
                </div>
                <GridView items={filtered} />
            </div>
        </div>
    );
}
