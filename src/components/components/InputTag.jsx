import { useState } from 'react';

const InputTag = ({ label, type = "text", value, onChange, required, className = "" }) => {
    const [isFocused, setIsFocused] = useState(false);
    const hasValue = value && value.length > 0;

    return (
        <div className="relative">
            <input
                type={type}
                value={value}
                onChange={onChange}
                onFocus={() => setIsFocused(true)}
                onBlur={() => setIsFocused(false)}
                required={required}
                className={`w-64 border p-2 rounded outline-none focus:border-blue-500 ${className}`}
            />
            <label
                className={`absolute left-2 bg-white px-1 transition-all duration-200 pointer-events-none ${isFocused || hasValue
                        ? '-top-2.5 text-xs text-blue-500'
                        : 'top-2 text-gray-500'
                    }`}
            >
                {label}
            </label>
        </div>
    );
};

export default InputTag;
