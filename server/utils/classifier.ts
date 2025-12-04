interface ClassificationResult {
  category: string;
  confidence: "high" | "medium" | "low";
}

const categoryRules: { patterns: RegExp[]; category: string }[] = [
  {
    patterns: [/hdmi/i, /displayport/i, /vga/i, /dvi/i, /dp\s*cable/i],
    category: "cables/video",
  },
  {
    patterns: [/xlr/i, /trs/i, /rca/i, /audio\s*cable/i, /aux/i, /optical/i, /toslink/i],
    category: "cables/audio",
  },
  {
    patterns: [/usb/i, /thunderbolt/i, /lightning/i, /ethernet/i, /cat[56]/i, /type[- ]?c/i],
    category: "cables",
  },
  {
    patterns: [/nvme/i, /ssd/i, /ram/i, /ddr[345]/i, /gpu/i, /cpu/i, /motherboard/i, /psu/i, /power\s*supply/i, /graphics\s*card/i],
    category: "pc",
  },
  {
    patterns: [/screwdriver/i, /allen/i, /hex\s*key/i, /wrench/i, /plier/i, /drill/i, /tape/i, /cutter/i, /knife/i, /hammer/i],
    category: "tools",
  },
  {
    patterns: [/mic/i, /microphone/i, /speaker/i, /headphone/i, /amp/i, /amplifier/i, /audio\s*interface/i, /mixer/i, /preamp/i],
    category: "audio",
  },
  {
    patterns: [/hard\s*drive/i, /hdd/i, /external\s*drive/i, /flash\s*drive/i, /sd\s*card/i, /memory\s*card/i],
    category: "storage",
  },
];

export function classifyItem(name: string): ClassificationResult {
  const nameLower = name.toLowerCase();

  for (const rule of categoryRules) {
    for (const pattern of rule.patterns) {
      if (pattern.test(nameLower)) {
        return { category: rule.category, confidence: "high" };
      }
    }
  }

  if (/cable/i.test(nameLower) || /cord/i.test(nameLower) || /wire/i.test(nameLower)) {
    return { category: "cables", confidence: "medium" };
  }

  if (/adapter/i.test(nameLower) || /adaptor/i.test(nameLower) || /converter/i.test(nameLower)) {
    return { category: "cables", confidence: "medium" };
  }

  return { category: "uncategorized", confidence: "low" };
}

export function getCategoryPrefix(category: string): string {
  const prefixMap: Record<string, string> = {
    "cables/video": "C-VID",
    "cables/audio": "C-AUD",
    "cables": "C-CBL",
    "pc": "C-PC",
    "tools": "C-TLS",
    "audio": "C-AUD",
    "storage": "C-STR",
    "uncategorized": "C-GEN",
  };
  return prefixMap[category] || "C-GEN";
}
