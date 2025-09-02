import { useRef, useState } from "react";
import { Button } from "primereact/button";
import { Tooltip } from "primereact/tooltip";
import { Sidebar } from "primereact/sidebar";
import { PanelGroup, Panel, PanelResizeHandle, ImperativePanelHandle } from "react-resizable-panels";
import MainHeader from "../../shared/Header/Header";
import SideBar from "../../shared/Sidebar/Sidebar";
import ExpandToRightOptions from "../../shared/ExpandRightOptions/ExpandRightOptions";
import ChatInterface from "../ChatInterface/ChatInterface";
import { Icons } from "../../assets/icons";

export default function MainLayout() {
    const [showSidebar, setShowSidebar] = useState(false);
    const [chatOpen, setChatOpen] = useState(true);
    const [fullscreenRight, setFullscreenRight] = useState(false);
    const leftPanelRef = useRef<ImperativePanelHandle>(null);
    const [expandToRightSelectedPercentage, setExpandToRightSelectedPercentage] = useState<number | null>(30);
    const [movingTowards, setMovingTowards] = useState<"left" | "right">("right");
    const chatLabel = "Chat";
    const handleNewChat = () => {
        leftPanelRef.current?.resize(30);
        setExpandToRightSelectedPercentage(30);
        setChatOpen(true);
        setFullscreenRight(false);
    };

    const minimizeChat = () => {
        leftPanelRef.current?.resize(0);
        setChatOpen(false);
    };

    const maximizeChat = () => {
        leftPanelRef.current?.resize(expandToRightSelectedPercentage ?? 30);
        setChatOpen(true);
        setFullscreenRight(false);
    };

    const toggleFullscreenRight = () => {
        if (fullscreenRight) {
            setFullscreenRight(false);
            if (!chatOpen) maximizeChat();
        } else {
            setFullscreenRight(true);
            minimizeChat();
        }
    };

    return (
        <div className="h-screen w-screen bg-[#F8FAFC] text-[#0F172A] flex flex-col">
            <Tooltip target=".newChatBtn" content="New Chat" position="top" />
            <Tooltip target=".toggleChatButton" content={chatOpen ? `Minimize ${chatLabel}` : ``} position="top" />
            <Tooltip target=".expandToRight" content="Increase Chat Width" position="top" />
            <Tooltip target=".fullscreenBtn" content={fullscreenRight ? "Exit Fullscreen" : "Fullscreen"} position="top" />
            {!fullscreenRight && <MainHeader setShowSidebar={setShowSidebar} />}
            <div className="relative flex-1 min-h-0">
                {(!chatOpen || fullscreenRight) && (
                    <>
                        <Button
                            key={!chatOpen ? "maximizeChatButton" : " "}
                            icon="pi pi-comments"
                            onClick={maximizeChat}
                            className={`maximizeChatButton w-[58px] h-[58px] bottom-5 left-5 flex justify-center items-center !absolute z-[100] bg-[#fff] border border-[#d1d5db] rounded-full`}
                        />
                        <Tooltip target=".maximizeChatButton" content={!chatOpen ? `Maximize ${chatLabel}` : ""} position="top" />
                    </>
                )}

                <PanelGroup direction="horizontal" className="h-full w-full">
                    <Panel ref={leftPanelRef} defaultSize={30} minSize={20} collapsible onExpand={() => setChatOpen(true)} onCollapse={() => setChatOpen(false)} className="bg-white overflow-hidden">
                        <div className="h-16 w-full px-3 flex items-center gap-3">
                            <div className="ml-auto inline-flex items-center gap-2">
                                <Button icon={<Icons.NewChatIcon />} className="newChatBtn !text-[#838C95]" onClick={handleNewChat} text />
                                <ExpandToRightOptions
                                    panelRef={leftPanelRef as unknown as React.RefObject<{ resize: (percent: number) => void }>}
                                    expandToRightSelectedPercentage={expandToRightSelectedPercentage}
                                    setExpandToRightSelectedPercentage={(v) => setExpandToRightSelectedPercentage(v)}
                                    setExpandToLeftSelectedPercentage={() => null}
                                    movingTowards={movingTowards}
                                    setMovingTowards={setMovingTowards}
                                />
                                <Button
                                    rounded
                                    text
                                    aria-label={chatOpen ? `Minimize ${chatLabel}` : `Maximize ${chatLabel}`}
                                    icon={chatOpen ? "pi pi-times" : "pi pi-window-maximize"}
                                    className="toggleChatButton p-2 bg-white !text-[#838C95]"
                                    onClick={chatOpen ? minimizeChat : maximizeChat}
                                />
                            </div>
                        </div>
                        <div className="h-px bg-slate-200" />
                        <div className="h-[calc(100%-4rem)]">
                            <ChatInterface />
                        </div>
                    </Panel>

                    {chatOpen && <PanelResizeHandle className="w-1 bg-gray-300 cursor-col-resize" />}

                    <Panel className="overflow-auto">
                        <div className="h-12 w-full px-4 flex items-center justify-end">
                            <div className="h-6 mr-3" />
                            <Button icon={fullscreenRight ? "pi pi-window-minimize" : "pi pi-expand"} className="fullscreenBtn p-button-text !mt-2 !text-[#838C95]" onClick={toggleFullscreenRight} />
                        </div>

                        <div className="px-6 pb-10">
                            <h1 className="mt-4 text-[40px] leading-tight font-semibold text-[#3D43F2]">Welcome to Agent Space</h1>
                            <p className="mt-3 text-slate-600 max-w-3xl">
                                Agent Space unifies Salesforce, SharePoint, ServiceNow, and Jira into one smart chat. Quickly find answers, fill knowledge gaps, draft content, and get sales insights —
                                without switching between tools.
                            </p>

                            {/* Example static cards */}
                            <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-4 max-w-4xl">
                                {["Detailed Product Spec", "Technical Docs", "Company benefits & HR policies", "How to book leave / time off"].map((t) => (
                                    <div key={t} className="bg-white border rounded-xl p-4 flex items-center gap-3">
                                        <i className="pi pi-file text-[#6D4CFF]" />
                                        <div className="font-medium">{t}</div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </Panel>
                </PanelGroup>

                <div className="fixed bottom-6 right-8">
                    <Button label="Next" icon="pi pi-arrow-right" iconPos="right" className="h-11 px-6 rounded-full bg-[#6D4CFF] text-white border-0" />
                </div>
            </div>

            <Sidebar
                visible={showSidebar}
                onHide={() => setShowSidebar(false)}
                closeOnEscape
                modal={false}
                position="right"
                className="w-[275px] border-l border-[#E5E7EB] shadow-md"
                closeIcon={<></>}
                showCloseIcon={false}
                header={
                    <div className="flex justify-end items-start w-full pt-2 px-7">
                        <Button
                            icon="pi pi-times"
                            title="Click to close sidebar"
                            className="w-10 h-10 cursor-pointer border !border-[#D1D5DB] !rounded-[6px] p-2 !text-[#838C95]"
                            onClick={() => setShowSidebar(false)}
                            text
                        />
                    </div>
                }
            >
                <SideBar openNewChat={handleNewChat} />
            </Sidebar>
        </div>
    );
}
