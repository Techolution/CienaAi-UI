import { Icons } from "../../assets/icons";

export default function MainHeader({ setShowSidebar }: { setShowSidebar: React.Dispatch<React.SetStateAction<boolean>> }) {
    return (
        <header className="relative h-20 w-full bg-white flex items-center px-5 border-b">
            <div className="flex items-center">
                <Icons.Ciena />
            </div>
            <div className="ml-auto">
                <button title="Open sidebar" className="inline-flex h-10 w-10 items-center justify-center rounded-xl cursor-pointer bg-white" onClick={() => setShowSidebar(true)}>
                    <i className="pi pi-bars text-slate-600 !text-2xl" />
                </button>
            </div>
        </header>
    );
}
