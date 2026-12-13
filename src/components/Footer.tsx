import LinkEl from "./LinkEl";
import ListGroup from "./ListGroup";
import type { ListGroupProps } from "./ListGroup";

interface FooterProps {
    name: string;
    about: string;
    lists: Omit<ListGroupProps, "listClass">[];
}

const year = new Date().getFullYear();

const MD_COLS: Record<number, string> = {
    1: "md:grid-cols-1",
    2: "md:grid-cols-2",
    3: "md:grid-cols-3",
    4: "md:grid-cols-4",
};
const LG_COLS: Record<number, string> = {
    1: "lg:grid-cols-1",
    2: "lg:grid-cols-2",
    3: "lg:grid-cols-3",
    4: "lg:grid-cols-4",
    5: "lg:grid-cols-5",
    6: "lg:grid-cols-6",
};

export default function Footer({
    name,
    about,
    lists,
}: FooterProps): React.JSX.Element {
    const columns = lists.length + 1;
    const mdCols = MD_COLS[Math.min(columns, 4)] ?? "md:grid-cols-2";
    const lgCols = LG_COLS[Math.min(columns, 6)] ?? "lg:grid-cols-2";

    return (
        <div className="grow flex flex-col">
            <div className="grow py-10" />
            <footer className="border-t border-slate-200 bg-white dark:bg-slate-900 dark:border-slate-800">
                <div
                    className={`max-w-6xl mx-auto p-5 grid grid-cols-2 ${mdCols} ${lgCols} gap-20`}
                >
                    <div>
                        <div className="font-semibold mb-3">
                            <LinkEl
                                text="About"
                                href="/about"
                                button={false}
                                newtab={false}
                            />
                        </div>
                        <p className="text-xs text-slate-600 dark:text-slate-400 whitespace-break-spaces">
                            {about}
                        </p>
                    </div>
                    {lists.map((lg) => (
                        <ListGroup
                            key={lg.heading}
                            heading={lg.heading}
                            items={lg.items}
                            listClass="text-xs text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white"
                        />
                    ))}
                </div>

                <div>
                    <p className="text-right text-sm text-slate-500 dark:text-slate-400">
                        &copy; {year} {name}. All rights reserved.
                    </p>
                </div>
            </footer>
        </div>
    );
}
