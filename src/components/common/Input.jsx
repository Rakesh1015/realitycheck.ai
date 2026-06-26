import React, { forwardRef } from 'react';

const Input = forwardRef(({
    label,
    icon: Icon,
    error,
    className = '',
    wrapperClassName = '',
    ...props
}, ref) => {
    return (
        <div className={`w-full ${wrapperClassName}`}>
            {label && (
                <label className="block text-sm font-medium text-[#1E293B] mb-2">
                    {label}
                </label>
            )}
            <div className="relative">
                {Icon && (
                    <div className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400">
                        <Icon className="h-5 w-5" />
                    </div>
                )}
                <input
                    ref={ref}
                    className={`
            w-full py-3 bg-white/50 border rounded-lg transition-all outline-none
            focus:ring-2 focus:ring-[#6366F1] focus:border-transparent
            ${Icon ? 'pl-10 pr-4' : 'px-4'}
            ${error ? 'border-red-500 focus:ring-red-500' : 'border-gray-200'}
            ${className}
          `}
                    {...props}
                />
            </div>
            {error && (
                <p className="mt-1 text-sm text-red-500">{error}</p>
            )}
        </div>
    );
});

Input.displayName = 'Input';
export default Input;
