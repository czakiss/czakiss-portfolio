import { useState, useEffect } from "react";

export function useMousePosition() {
    const [mouse, setMouse] = useState({ x: -9999, y: -9999 });

    useEffect(() => {
        const handleMouseMove = (e: MouseEvent) => {
            setMouse({ x: e.clientX, y: e.clientY });
        };

        window.addEventListener("mousemove", handleMouseMove);

        return () => window.removeEventListener("mousemove", handleMouseMove);
    }, []);

    return mouse;
}
