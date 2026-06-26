import React from 'react';
import { motion } from 'framer-motion';

export default function Button({
    children,
    variant = 'primary',
    size = 'md',
    className = '',
    isLoading = false,
    ...props
}) {
    const baseStyles = "inline-flex items-center justify-center font-medium rounded-lg transition-all focus:outline-none focus:ring-2 focus:ring-offset-2 disabled:opacity-70 disabled:cursor-not-allowed";

    const variants = {
        primary: "gradient-button text-white focus:ring-[#6366F1]",
        secondary: "bg-[#F8FAFC] text-[#1E293B] border border-[#E2E8F0] hover:bg-[#E2E8F0] focus:ring-[#E2E8F0]",
        outline: "border-2 border-[#6366F1] text-[#6366F1] hover:bg-indigo-50 focus:ring-[#6366F1]",
        danger: "bg-[#EF4444] text-white hover:bg-red-600 focus:ring-red-500",
        ghost: "text-[#64748B] hover:text-[#1E293B] hover:bg-gray-100 focus:ring-gray-200"
    };

    const sizes = {
        sm: "px-3 py-1.5 text-sm",
        md: "px-4 py-2 text-base",
        lg: "px-6 py-3 text-lg"
    };

    return (
        <motion.button
            whileHover={{ scale: props.disabled || isLoading ? 1 : 1.02 }}
            whileTap={{ scale: props.disabled || isLoading ? 1 : 0.98 }}
            className={`${baseStyles} ${variants[variant]} ${sizes[size]} ${className}`}
            disabled={isLoading || props.disabled}
            {...props}
        >
            {isLoading ? (
                <span className="flex items-center gap-2">
                    <div className="animate-spin h-4 w-4 border-2 border-current border-t-transparent rounded-full" />
                    Loading...
                </span>
            ) : children}
        </motion.button>
    );
}
