import { useCallback, useEffect, useState } from "react";
import Button from "../components/Button";

type Status = "typing" | "submitting" | "success";

interface ContactFormProps {
    url: string;
}

export default function ContactForm({ url }: ContactFormProps) {
    const [email, setEmail] = useState<string>("");
    const [message, setMessage] = useState<string>("");
    const [error, setError] = useState<Error | null>(null);
    const [status, setStatus] = useState<Status>("typing");

    const handleSubmit = useCallback(
        async (e: React.SubmitEvent<HTMLFormElement>) => {
            e.preventDefault();
            setStatus("submitting");
            try {
                await submitForm(email, message, url);
                setStatus("success");
            } catch (err) {
                setStatus("typing");
                setError(err instanceof Error ? err : new Error(String(err)));
            }
        },
        [email, message, url],
    );

    const handleFormSubmit = useCallback(
        (e: React.SubmitEvent<HTMLFormElement>) => {
            void handleSubmit(e);
        },
        [handleSubmit],
    );

    const handleTextAreaChange = useCallback(
        (e: React.ChangeEvent<HTMLTextAreaElement>) => {
            setMessage(e.target.value);
        },
        [],
    );

    const handleInputChange = useCallback(
        (e: React.ChangeEvent<HTMLInputElement>) => {
            setEmail(e.target.value);
        },
        [],
    );

    const isSubmittable = useCallback(
        () => !(message.length === 0 || status === "submitting"),
        [message, status],
    );

    useEffect(() => {
        if (status !== "success") return undefined;
        const timer = setTimeout(() => {
            setStatus("typing");
        }, 5000);

        return () => {
            clearTimeout(timer);
        };
    }, [status]);

    return (
        <div>
            <h2 className="text-xl font-bold" id="contact">
                Contact me
            </h2>
            <form
                className="flex flex-col gap-5 py-5"
                onSubmit={handleFormSubmit}
            >
                <div className="flex flex-row grow w-full">
                    <div className="bg-indigo-400 rounded-l-lg p-3" />
                    <input
                        value={email}
                        onChange={handleInputChange}
                        disabled={status === "submitting"}
                        className="w-full p-1 rounded-r-lg bg-indigo-200 text-black"
                        placeholder="email@example.com"
                    />
                </div>
                <div className="flex flex-row grow w-full">
                    <div className="bg-indigo-400 rounded-l-lg p-3" />

                    <textarea
                        value={message}
                        onChange={handleTextAreaChange}
                        disabled={status === "submitting"}
                        className="w-full p-2 rounded-r-lg  bg-indigo-200 text-black"
                        placeholder="your message"
                    />
                </div>

                <div className="flex flex-row">
                    <Button
                        text="Submit"
                        active={isSubmittable}
                        type="submit"
                    />
                    <div className="px-10">
                        {error !== null && (
                            <p className="Error">{error.message}</p>
                        )}
                        {status === "success" && <p>Message sent</p>}
                    </div>
                </div>
            </form>
        </div>
    );
}

async function submitForm(
    email: string,
    message: string,
    url: string,
): Promise<void> {
    if (!isValidEmail(email)) {
        throw new Error("Invalid email");
    }

    const response = await fetch(url, {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
        },
        body: JSON.stringify({
            email: email,
            subject: `Automatic message from ${email}`,
            message: message,
        }),
    });

    if (!response.ok) {
        throw new Error("Failed to submit form");
    }
}

function isValidEmail(email: string): boolean {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/u;
    return emailRegex.test(email);
}
