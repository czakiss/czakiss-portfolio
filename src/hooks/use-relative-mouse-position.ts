import { useRef, useEffect, useState } from "react";
import { useMousePosition } from "./use-mouse-position.ts";

export function useRelativeMousePosition() {
    const ref = useRef<HTMLDivElement>(null);
    const globalMouse = useMousePosition();
    const [localMouse, setLocalMouse] = useState({ x: -9999, y: -9999 });

    useEffect(() => {
        if (!ref.current) return;
        const rect = ref.current.getBoundingClientRect();
        setLocalMouse({
            x: globalMouse.x - rect.left,
            y: globalMouse.y - rect.top,
        });
    }, [globalMouse]);

    return { ref, localMouse };
}
