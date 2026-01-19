import {useRelativeMousePosition} from "@/hooks/use-relative-mouse-position.ts";
import React from "react";

export function useAnimatedBorderStyle() {
    const { ref, localMouse } = useRelativeMousePosition();
    const beforeStyle: React.CSSProperties = {
        background: `radial-gradient(200px circle at ${localMouse.x}px ${localMouse.y}px, rgba(245,158,11,0.56), transparent 40%)`,
    };

    const borderStyle: React.CSSProperties = {
        background: `radial-gradient(200px circle at ${localMouse.x}px ${localMouse.y}px, rgba(245,158,11,0.3), transparent 40%)`,
    };


    return {beforeStyle, borderStyle, ref, localMouse}
}
