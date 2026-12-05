import { useCallback, useState } from "react";

interface DropdownProps {
    display: string;
    values: string[];
    onSelect: (value: string | null) => void;
}

export default function Dropdown({
    display,
    values,
    onSelect,
}: DropdownProps): React.JSX.Element {
    const [isOpen, setIsOpen] = useState(false),
        [currentValue, setCurrentValue] = useState("none"),
        toggleOpen = useCallback(() => {
            setIsOpen((prev) => !prev);
        }, []),
        selectNone = useCallback(() => {
            setCurrentValue("");
            onSelect(null);
            setIsOpen(false);
        }, [onSelect]),
        selectItem = useCallback(
            (e: React.MouseEvent<HTMLButtonElement>) => {
                const v = e.currentTarget.value;
                setCurrentValue(v);
                onSelect(v);
                setIsOpen(false);
            },
            [onSelect],
        );

    return (
        <div className="flex-col relative text-black">
            <div className="flex-row">
                <div className="grow" />
                <button
                    type="button"
                    onClick={toggleOpen}
                    className="rounded-lg cursor-pointer  hover:bg-blue-200 bg-blue-100 dark:bg-indigo-500 dark:hover:bg-indigo-400 border-black px-4 py-2"
                >
                    {values.includes(currentValue) ? currentValue : display}
                </button>
            </div>

            {isOpen && (
                <div className="absolute overflow-auto text-left mt-1 max-h-100 right-0 flex-col rounded-lg bg-blue-100 dark:bg-indigo-500 border-black shadow-lg">
                    <button
                        type="button"
                        onClick={selectNone}
                        className="block rounded-lg  w-full px-4 py-2 hover:bg-blue-200 dark:hover:bg-indigo-400 "
                    >
                        none
                    </button>
                    {values.map((v) => (
                        <button
                            type="button"
                            key={v}
                            value={v}
                            onClick={selectItem}
                            className="block rounded-lg w-full px-4 py-2 hover:bg-blue-200 dark:hover:bg-indigo-400"
                        >
                            {v}
                        </button>
                    ))}
                </div>
            )}
        </div>
    );
}
