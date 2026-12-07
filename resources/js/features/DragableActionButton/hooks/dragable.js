import { useState, useRef, useEffect } from "react";
// offsetY: jarak posisi awal dari bawah layar, supaya beberapa tombol tidak bertumpuk saat pertama muncul
const useDragable = (onClick, offsetY = 200) => {
    const [position, setPosition] = useState({ x: 0, y: 0 });

    const isDragging = useRef(false);
    const hasMoved = useRef(false);
    const startPos = useRef({ x: 0, y: 0 });
    const offset = useRef({ x: 0, y: 0 });
    const buttonRef = useRef(null);

    useEffect(() => {
        setPosition({
            x: window.innerWidth - 80,
            y: window.innerHeight - offsetY,
        });
    }, []);

    const handlePointerDown = (e) => {
        isDragging.current = true;
        hasMoved.current = false;
        startPos.current = { x: e.clientX, y: e.clientY };

        e.currentTarget.setPointerCapture(e.pointerId);

        offset.current = {
            x: e.clientX - position.x,
            y: e.clientY - position.y,
        };
    };

    const handlePointerMove = (e) => {
        if (!isDragging.current) return;

        if (
            Math.abs(e.clientX - startPos.current.x) > 5 ||
            Math.abs(e.clientY - startPos.current.y) > 5
        ) {
            hasMoved.current = true;
        }

        const newX = e.clientX - offset.current.x;
        const newY = e.clientY - offset.current.y;

        const btnWidth = buttonRef.current?.offsetWidth || 56;
        const btnHeight = buttonRef.current?.offsetHeight || 56;
        const clampedX = Math.max(16, Math.min(newX, window.innerWidth - btnWidth - 16));
        const clampedY = Math.max(16, Math.min(newY, window.innerHeight - btnHeight - 16));

        setPosition({ x: clampedX, y: clampedY });
    };

    const handlePointerUp = (e) => {
        isDragging.current = false;
        e.currentTarget.releasePointerCapture(e.pointerId);
    };

    const handleClick = (e) => {
        if (hasMoved.current) {
            e.preventDefault();
            return;
        }
        if (onClick) onClick();
    };

    return {
        buttonRef,
        handlePointerDown,
        handlePointerMove,
        handlePointerUp,
        handleClick,
        position
    }
}
export default useDragable;