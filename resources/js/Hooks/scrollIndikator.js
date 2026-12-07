import { useRef, useEffect } from "react";
const useIndicator = (gapPx, itemSelector) => {
    const containerRef = useRef(null);
    const indicatorRef = useRef(null);

    useEffect(() => {
        if (!containerRef.current || !indicatorRef.current) return;
        const items = containerRef.current.querySelectorAll(itemSelector);
        if (!items.length) return;

        indicatorRef.current.innerHTML = '';
        items.forEach(() => {
            const dot = document.createElement('span');
            dot.className = 'indicator-dot h-2 w-2 rounded-full bg-gray-300 transition-all duration-300';
            indicatorRef.current.appendChild(dot);
        });
        const dots = indicatorRef.current.querySelectorAll('.indicator-dot');
        function update() {
            const itemWidth = items[0].offsetWidth + gapPx;
            const activeIndex = Math.round(containerRef.current.scrollLeft / itemWidth);
            dots.forEach((dot, idx) => {
                const active = idx === activeIndex;
                dot.classList.toggle('bg-primary', active);
                dot.classList.toggle('w-5', active);
                dot.classList.toggle('bg-gray-300', !active);
            })
        }
        update();
        containerRef.current.addEventListener('scroll', update);
        return () => {
            containerRef.current?.removeEventListener('scroll', update);
        }
    }, [gapPx, itemSelector]);
    return { containerRef, indicatorRef};
}
export default useIndicator;

