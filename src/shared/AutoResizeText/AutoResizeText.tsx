import { ChangeEvent, FC, useRef, useEffect, MouseEventHandler, FocusEventHandler } from 'react';

interface AutoResizeTextareaProps {
    value: string;
    onChange: (e: ChangeEvent<HTMLTextAreaElement>) => void;
    placeholder?: string;
    className?: string;
    onClick?: MouseEventHandler<HTMLTextAreaElement>;
    onFocus?: FocusEventHandler<HTMLTextAreaElement>;
    onBlur?: FocusEventHandler<HTMLTextAreaElement>;
    handleSend: () => void;
    isStreaming: boolean;
}

const AutoResizeTextareaComponent: FC<AutoResizeTextareaProps> = ({
    value,
    onChange,
    placeholder,
    className = '',
    onClick,
    handleSend,
    isStreaming,
    onBlur,
    onFocus,
}) => {
    const textareaRef = useRef<HTMLTextAreaElement>(null);

    useEffect(() => {
        if (textareaRef.current) {
            // Reset height to recalculate scrollHeight correctly
            textareaRef.current.style.height = 'auto';
            // Get the computed line-height or default to 24px if not available
            const computedLineHeight =
                parseInt(window.getComputedStyle(textareaRef.current).lineHeight, 10) || 24;
            const maxHeight = computedLineHeight * 4;
            // Set height to the lesser of the scrollHeight or maxHeight
            textareaRef.current.style.height = `${Math.min(
                textareaRef.current.scrollHeight,
                maxHeight,
            )}px`;
            textareaRef.current.scrollTop = textareaRef.current.scrollHeight;
        }
    }, [value]);

    return (
        <textarea
            id="auto-resize-textarea"
            ref={textareaRef}
            rows={1}
            placeholder={placeholder}
            value={value}
            onChange={onChange}
            className={`flex-1 px-3 py-2 focus:outline-none resize-none overflow-y-auto ${className}`}
            onClick={onClick}
            onKeyDown={e => {
                if (e.key === 'Enter' && !e.shiftKey) {
                    e.preventDefault();
                    handleSend();
                }
            }}
            disabled={isStreaming}
            onFocus={onFocus}
            onBlur={onBlur}
        />
    );
};

export default AutoResizeTextareaComponent;
