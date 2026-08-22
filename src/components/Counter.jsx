import React, { useState, useEffect } from 'react';

const Counter = ({ value, suffix = "" }) => {
    const [count, setCount] = useState(0);
    const [ref, setRef] = useState(null);
    const [inView, setInView] = useState(false);

    useEffect(() => {
        if (!ref) return;
        const observer = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting) {
                    setInView(true);
                    observer.unobserve(ref);
                }
            },
            { threshold: 0.1 }
        );
        observer.observe(ref);
        return () => observer.disconnect();
    }, [ref]);

    useEffect(() => {
        if (!inView) return;
        let start = 0;
        const end = parseInt(value);
        if (start === end) return;

        let totalDuration = 2000;
        let incrementTime = (totalDuration / end) > 10 ? (totalDuration / end) : 10;

        let timer = setInterval(() => {
            const step = Math.ceil(end / 100);
            start += step;
            if (start >= end) {
                setCount(end);
                clearInterval(timer);
            } else {
                setCount(start);
            }
        }, incrementTime);

        return () => clearInterval(timer);
    }, [inView, value]);

    return (
        <span ref={setRef} className="tabular-nums">
            {count}{suffix}
        </span>
    );
};

export default Counter;
