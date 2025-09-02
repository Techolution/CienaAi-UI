import { useEffect, useRef, useState } from "react";
import AutoResizeTextareaComponent from "../../shared/AutoResizeText/AutoResizeText";
import { Icons } from "../../assets/icons";

type ChatMsg = {
    id: string;
    role: "assistant" | "user";
    content: string;
    time: Date;
};

export default function ChatInterface() {
    const [input, setInput] = useState("");
    const [messages, setMessages] = useState<ChatMsg[]>([
        {
            id: "welcome-1",
            role: "assistant",
            time: new Date(),
            content: `👋 Hi John, welcome to **Agent Space** — your one place for answers.

I can help you:

🔎 Find info across Salesforce, SharePoint, ServiceNow & Jira  
📊 Spot knowledge gaps in the KB  
✍️ Draft articles, slides, summarize etc  
💼 Build sales pitches or compare products  

What would you like to start with?`,
        },
    ]);

    const scrollRef = useRef<HTMLDivElement | null>(null);

    useEffect(() => {
        if (!scrollRef.current) return;
        scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }, [messages.length]);

    const send = () => {
        const text = input.trim();
        if (!text) return;
        setMessages((prev) => [...prev, { id: crypto.randomUUID(), role: "user", content: text, time: new Date() }]);
        setInput("");
    };

    return (
        <div className="h-full w-full bg-[#FBFAFF] flex flex-col">
            {/* Scrollable feed */}
            <div ref={scrollRef} className="flex-1 overflow-y-auto px-3 pt-6">
                <div className="flex flex-col justify-end gap-6 min-h-full">
                    {messages.map((m) => {
                        const isUser = m.role === "user";
                        return (
                            <div key={m.id} className={`w-full flex ${isUser ? "justify-end" : "justify-start"}`}>
                                <div className={`${isUser ? "items-end" : "items-start"} flex flex-col pr-4`}>
                                    <div className={`flex items-start ${isUser ? "justify-end" : "justify-start"}`}>
                                        {!isUser && <Icons.AiIcon className="px-2" />}
                                        {isUser ? (
                                            <div className="w-2/3 bg-[#F2F3F5] text-slate-800 rounded-2xl px-4 py-3 shadow-sm">
                                                <div className="text-base leading-7">{m.content}</div>
                                            </div>
                                        ) : (
                                            <div className="w-3/4 leading-relaxed text-slate-800 text-base">
                                                <MessageMarkdown text={m.content} />
                                            </div>
                                        )}
                                    </div>

                                    <div className={`mt-2 text-[12px] text-slate-400 ${isUser ? "text-right" : "text-left ml-8"}`}>
                                        {m.time.toLocaleTimeString([], {
                                            hour: "2-digit",
                                            minute: "2-digit",
                                        })}
                                    </div>
                                </div>
                            </div>
                        );
                    })}
                </div>
            </div>

            {/* Input */}
            <div className="flex items-end py-1 rounded-[8px] bg-white m-5 border-gray-700">
                <AutoResizeTextareaComponent
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                    placeholder="Search across your work tools..."
                    handleSend={send}
                    isStreaming={false}
                    className="w-full bg-white"
                />
                <button onClick={send} aria-label="Send message" className="p-2 text-gray-500 group-focus-within:text-purple pi pi-send !text-2xl mr-1" />
            </div>
        </div>
    );
}

/** Minimal bold + line-break renderer */
function MessageMarkdown({ text }: { text: string }) {
    const html = text.replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>").replace(/\n/g, "<br/>");
    return <div className="text-slate-800" dangerouslySetInnerHTML={{ __html: html }} />;
}
