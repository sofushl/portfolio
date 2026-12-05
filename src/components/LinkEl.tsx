export interface LinkElProps {
    text: string;
    href: string;
    className?: string;
    newtab?: boolean | undefined;
    button?: boolean | undefined;
}

export default function LinkEl({
    text,
    href,
    className = "",
    newtab = true,
    button = true,
}: LinkElProps): React.JSX.Element {
    return (
        <a
            href={href}
            className={`block ${className} ${button ? `p-2 rounded-lg cursor-pointer hover:bg-blue-200 bg-blue-100 dark:bg-indigo-500 dark:hover:bg-indigo-400 text-black border-black` : ""}`}
            {...(newtab && {
                rel: "noreferrer",
                target: "_blank",
            })}
        >
            {text}
        </a>
    );
}
