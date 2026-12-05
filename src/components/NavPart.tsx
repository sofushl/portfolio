import LinkEl from "./LinkEl";

export interface LinkProps {
    text: string;
    href: string;
    newtab?: boolean | undefined;
}

export default function NavPart({
    text,
    href,
    newtab,
}: LinkProps): React.JSX.Element {
    return (
        <div className="p-2">
            <LinkEl text={text} href={href} newtab={newtab} button={false} />
        </div>
    );
}
