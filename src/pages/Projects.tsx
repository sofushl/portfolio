import GridView from "../components/GridView.tsx";
import type { ItemProps } from "../components/GridView.tsx";
import Hero from "../components/Hero.tsx";
import staticProjectsData from "../../assets/projects.json";
import genProjectsData from "../../assets/generated/projects.json";
import { useCallback, useMemo } from "react";
import Dropdown from "../components/Dropdown.tsx";
import { useSearchParams } from "react-router-dom";

const byName = new Map<string, ItemProps>();
const generated: ItemProps[] = genProjectsData;
const overrides: ItemProps[] = staticProjectsData;
for (const p of [...generated, ...overrides]) {
    byName.set(p.name, { ...byName.get(p.name), ...p });
}
const projects = [...byName.values()];

const tagCounts = new Map<string, number>();
for (const tag of projects.flatMap((p) => p.tags ?? [])) {
    const key = tag.toLowerCase();
    tagCounts.set(key, (tagCounts.get(key) ?? 0) + 1);
}

const uniqueTags = [...tagCounts.entries()]
    .filter(([, count]) => count > 1)
    .toSorted(
        ([aTag, aCount], [bTag, bCount]) =>
            bCount - aCount || aTag.length - bTag.length,
    )
    .map(([tag]) => tag);

export default function Projects(): React.JSX.Element {
    const [searchParams, setSearchParams] = useSearchParams();
    const filter = searchParams.get("filter")?.toLowerCase() ?? null;

    const handleSelect = useCallback(
        (param: string | null): void => {
            setSearchParams(param === null ? {} : { filter: param });
        },
        [setSearchParams],
    );

    const filtered = useMemo(
        () =>
            projects.filter((p) => filter === null || p.tags?.includes(filter)),
        [filter],
    );

    return (
        <div className="flex flex-col ">
            <div className="flex-1">
                <Hero name="Project Overview" tagline="" />
            </div>
            <div className="flex-1">
                <div className="flex pb-4 px-10">
                    <div className="grow" />
                    <Dropdown
                        display="Filter"
                        values={uniqueTags}
                        value={filter}
                        onSelect={handleSelect}
                    />
                </div>
                <GridView items={filtered} />
            </div>
        </div>
    );
}
