
import React from 'react';

interface SpinnerProps {
    message: string;
}

const Spinner: React.FC<SpinnerProps> = ({ message }) => {
    return (
        <div className="flex flex-col items-center justify-center p-16 space-y-4">
            <div className="w-16 h-16 border-4 border-slate-600 border-t-indigo-500 rounded-full animate-spin"></div>
            <p className="text-slate-300 text-lg">{message}</p>
        </div>
    );
};

export default Spinner;