"use client";

import { useDesign } from "@/components/design-system/DesignProvider";

const ColorSwitchButton = () => {
  const { paletteName, setPaletteName, palettes } = useDesign();

  return (
    <div className="p-4 bg-neutral-800 border border-neutral-700">
      <h3>컬러 팔레트</h3>
      {palettes.map((palette) => (
        <button
          key={palette.name}
          type="button"
          onClick={() => setPaletteName(palette.name)}
          className={`flex items-center gap-1.5 px-2 py-1 rounded-md transition-colors ${
            paletteName === palette.name ? "bg-neutral-500 border border-neutral-400" : "bg-neutral-900"
          }`}
        >
          <span
            className="size-2.5 rounded-full ring-1 ring-white/60"
            style={{ background: palette.swatch }}
          />
          <span className="text-xs text-white">{palette.label}</span>
        </button>
      ))}
    </div>
  );
};

export default ColorSwitchButton;
