import React, { useRef } from 'react';
import { useReveal } from '../home/useReveal';

const Page = ({ className, children }) => {
    const root = useRef(null);
    useReveal(root);
    return <main ref={root} className={`home p-page ${className}`}>{children}</main>;
};

export default Page;
