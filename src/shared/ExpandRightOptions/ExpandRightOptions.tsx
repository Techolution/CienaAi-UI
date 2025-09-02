import React, { JSX, useState } from "react";
import { Button } from "primereact/button";
import { ThirtyPercentIcon, FiftyPercentIcon, SeventyFivePercentIcon, HundredPercentIcon, RightCustomIcon, LeftCustomIcon, TwentyPercentIcon } from "./RightOptionsIcons";

type ExpandToRightOptionsProps = {
    panelRef: React.RefObject<{ resize: (percent: number) => void }>;
    expandToRightSelectedPercentage: number | null;
    setExpandToRightSelectedPercentage: (value: number | null) => void;
    setExpandToLeftSelectedPercentage: (value: number | null) => void;
    movingTowards: "left" | "right";
    setMovingTowards: (value: "left" | "right") => void;
};

const percentageIcons: { [key: number]: JSX.Element } = {
    20: <TwentyPercentIcon />,
    30: <ThirtyPercentIcon />,
    50: <FiftyPercentIcon />,
    75: <SeventyFivePercentIcon />,
    100: <HundredPercentIcon />,
};

const RESIZE_OPTIONS = [20, 30, 50, 75, 100];

const ExpandToRightOptions = ({
    panelRef,
    expandToRightSelectedPercentage,
    setExpandToRightSelectedPercentage,
    setExpandToLeftSelectedPercentage,
    movingTowards,
    setMovingTowards,
}: ExpandToRightOptionsProps) => {
    const [showOptions, setShowOptions] = useState(false);

    const handleResize = (percent: number) => {
        const prev = expandToRightSelectedPercentage;
        if (prev !== null) {
            setMovingTowards(prev > percent ? "left" : prev < percent ? "right" : movingTowards);
        }
        panelRef.current?.resize(percent);
        setExpandToRightSelectedPercentage(percent);
        setExpandToLeftSelectedPercentage(null);
    };

    const getNextResizeValue = () => {
        const map: Record<number, number> = {
            20: 30,
            30: movingTowards === "left" ? 20 : 50,
            50: movingTowards === "left" ? 30 : 75,
            75: 50,
            100: 75,
        };
        if (expandToRightSelectedPercentage === null) return 20;
        return map[expandToRightSelectedPercentage] ?? 20;
    };

    const getIconDirection = () => {
        if (movingTowards === "left") {
            return expandToRightSelectedPercentage === null || expandToRightSelectedPercentage === 20 ? <RightCustomIcon /> : <LeftCustomIcon />;
        }
        return expandToRightSelectedPercentage === 75 || expandToRightSelectedPercentage === 100 ? <LeftCustomIcon /> : <RightCustomIcon />;
    };

    return (
        <div className="relative inline-block" onMouseEnter={() => setShowOptions(true)} onMouseLeave={() => setShowOptions(false)}>
            <Button aria-label="Expand to right" icon={getIconDirection} onClick={() => handleResize(getNextResizeValue())} className="expandToRight bg-[#fff]" rounded text />

            {showOptions && (
                <div className="absolute flex flex-row text-sm top-full -left-16 bg-white shadow-lg border rounded p-2 space-x-1 z-50 w-fit">
                    {RESIZE_OPTIONS.map((percent) => (
                        <div
                            className={"flex flex-col gap-2 hover:bg-gray-100 p-1 rounded cursor-pointer " + (expandToRightSelectedPercentage === percent ? "bg-gray-200 border border-gray-300" : "")}
                            onClick={() => handleResize(percent)}
                            key={percent}
                        >
                            {percentageIcons[percent]}
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
};

export default ExpandToRightOptions;
