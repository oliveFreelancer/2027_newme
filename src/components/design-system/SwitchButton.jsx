"use client";

import React from "react";
import { useDesign } from "@/components/design-system/DesignProvider";

const SwitchButton = () => {
  const { designName, setDesignName, designNames, designs, components } =
    useDesign();
  return (
    <div className="p-4 bg-neutral-800 border border-neutral-700">
      <h3>디자인 종류</h3>
      <div className="flex gap-1">
      {designNames.map((name) => (
          <button
            key={name}
            onClick={() => setDesignName(name)}
            className={`px-2 py-0.5 rounded-md transition-colors ${
              designName === name ? "bg-neutral-500 border border-neutral-400" : "bg-neutral-900 "
            }`}
          >
            <span className="text-xs text-white">{designs[name].label}</span>
          </button>
        ))}
      </div>
     
    </div>
  );
};

export default SwitchButton;
