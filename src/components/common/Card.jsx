import React from 'react';
import { motion } from 'framer-motion';

export default function Card({ children, className = '', hover = false, ...props }) {
    const baseStyles = "bg-slate-800/50 backdrop-blur-sm border border-slate-700 rounded-2xl p-6 overflow-hidden relative shadow-lg";

    if (hover) {
        return (
            <motion.div
                whileHover={{ y: -5, boxShadow: "0 12px 40px rgba(0, 0, 0, 0.15)" }}
                transition={{ duration: 0.2 }}
                className={`${baseStyles} ${className}`}
                {...props}
            >
                {children}
            </motion.div>
        );
    }

    return (
        <div className={`${baseStyles} ${className}`} {...props}>
            {children}
        </div>
    );
}
