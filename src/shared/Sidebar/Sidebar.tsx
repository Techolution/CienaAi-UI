import { Button } from "primereact/button";
import { Icons } from "../../assets/icons";

const SideBar = ({ openNewChat }: { openNewChat: () => void }) => {
    return (
        <div className="h-full w-full flex flex-col gap-y-6 py-5 px-6 text-sm">
            <div className="flex-1 w-full flex flex-col items-center gap-y-6 border-b border-[#F3F4F6]">
                <div className="w-full flex flex-col gap-y-2">
                    <Button
                        label="New Conversation"
                        className={"w-full text-left !rounded-[6px] py-3 px-4 border gap-x-3 bg-transparent !text-[#838C95] !border-[#D1D5DB]"}
                        icon={<Icons.AiStarsIcon />}
                        onClick={openNewChat}
                        text
                    />
                    <Button icon="pi pi-plus" className={"w-full text-left !rounded-[6px] py-3 px-4 border gap-x-3 bg-transparent !text-[#838C95] !border-[#D1D5DB]"} label="New Project" text />
                </div>
            </div>
            <div className="flex flex-col items-center gap-y-0">
                <Button title="Click to log out" label="Sign out" icon="pi pi-sign-out" onClick={() => null} className="w-full px-4 py-3 mb-4 text-left gap-x-3 !text-black" text />
            </div>
        </div>
    );
};

export default SideBar;
