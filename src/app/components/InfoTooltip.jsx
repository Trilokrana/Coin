"use client";

import React from "react";

const InfoTooltip = ({ children, text }) => (
    <div className="group relative flex items-center">
        {children}
        <div className="absolute bottom-full mb-2 w-60 hidden group-hover:block z-20">
            <div className="relative rounded-lg border border-gray-200 bg-white p-3 text-xs text-gray-600 shadow-lg whitespace-pre-line">
                {text}
            </div>
        </div>
    </div>
);

export default InfoTooltip;