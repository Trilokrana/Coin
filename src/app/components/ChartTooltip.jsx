"use client";

import React from "react";

const ChartTooltip = ({ active, payload }) => {
  if (active && payload && payload.length) {
    const data = payload[0].payload;
    return (
      <div className="rounded-lg border border-gray-200 bg-white p-4 text-xs shadow-lg z-10">
        <p className="font-semibold text-gray-600">
          {new Date(data.date).toLocaleString("en-US", {
            year: "numeric",
            month: "short",
            day: "numeric",
            hour: "2-digit",
            minute: "2-digit",
            timeZoneName: "shortOffset",
          })}
        </p>
        <div className="mt-4 flex items-center justify-between gap-4">
          <span className="text-gray-500">Price:</span>
          <span className="font-bold text-gray-900">
            $
            {data.price.toLocaleString("en-US", {
              minimumFractionDigits: 2,
              maximumFractionDigits: 2,
            })}
          </span>
        </div>
        <div className="flex items-center justify-between gap-4">
          <span className="text-gray-500">Vol:</span>
          <span className="font-bold text-gray-900">
            $
            {data.vol.toLocaleString("en-US", {
              minimumFractionDigits: 0,
              maximumFractionDigits: 0,
            })}
          </span>
        </div>
      </div>
    );
  }
  return null;
};

export default ChartTooltip;
