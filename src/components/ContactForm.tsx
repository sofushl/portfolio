import { useCallback, useEffect, useState } from "react";
import Button from "../components/Button";

type Status = "typing" | "submitting" | "success";

interface ContactFormProps {
    url: string;
}

function isValidEmail(email: string): boolean {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/u;
    return emailRegex.test(email);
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
        body: JSON.stringify({
            email,
            message,
            subject: `Automatic message from ${email}`,
        }),
        headers: {
            "Content-Type": "application/json",
        },
        method: "POST",
    });

    if (!response.ok) {
        throw new Error("Failed to submit form");
    }
}

function useContactSubmit({
    email,
    message,
    url,
    setStatus,
    setError,
}: {
    email: string;
    message: string;
    url: string;
    setStatus: (status: Status) => void;
    setError: (error: Error | null) => void;
}): (e: React.SubmitEvent<HTMLFormElement>) => void {
    const handleSubmit = useCallback(
        async (e: React.SubmitEvent<HTMLFormElement>) => {
            e.preventDefault();
            setError(null);
            setStatus("submitting");
            try {
                await submitForm(email, message, url);
                setStatus("success");
            } catch (error_) {
                setStatus("typing");
                setError(
                    error_ instanceof Error
                        ? error_
                        : new Error(String(error_)),
                );
            }
        },
        [email, message, url, setStatus, setError],
    );

    return useCallback(
        (e: React.SubmitEvent<HTMLFormElement>) => {
            void handleSubmit(e);
        },
        [handleSubmit],
    );
}

export default function ContactForm({
    url,
}: ContactFormProps): React.JSX.Element {
    const [email, setEmail] = useState<string>("");
    const [message, setMessage] = useState<string>("");
    const [error, setError] = useState<Error | null>(null);
    const [status, setStatus] = useState<Status>("typing");
    const handleFormSubmit = useContactSubmit({
        email,
        message,
        url,
        setStatus,
        setError,
    });
    const handleTextAreaChange = useCallback(
        (e: React.ChangeEvent<HTMLTextAreaElement>) => {
            setMessage(e.target.value);
        },
        [setMessage],
    );
    const handleInputChange = useCallback(
        (e: React.ChangeEvent<HTMLInputElement>) => {
            setEmail(e.target.value);
        },
        [setEmail],
    );
    const isSubmittable = useCallback(
        () => !(message.length === 0 || status === "submitting"),
        [message, status],
    );

    useEffect(() => {
        const timer =
            status === "success"
                ? setTimeout(() => {
                      setStatus("typing");
                  }, 5000)
                : null;

        return (): void => {
            if (timer !== null) {
                clearTimeout(timer);
            }
        };
    }, [status, setStatus]);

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
                        type="email"
                        name="email"
                        aria-label="Your email"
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
                        name="message"
                        aria-label="Your message"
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
