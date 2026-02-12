import { useState } from "react";
import { Calendar } from "lucide-react";
import { Button } from "../ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "../ui/select";
import { Input } from "../ui/input";
import { Label } from "../ui/label";
import { Popover, PopoverContent, PopoverTrigger } from "../ui/popover";

export interface DateRange {
  startDate: string;
  endDate: string;
  preset: string;
}

interface DateRangePickerProps {
  value: DateRange;
  onChange: (range: DateRange) => void;
}

const PRESETS = [
  { value: "today", label: "Today" },
  { value: "yesterday", label: "Yesterday" },
  { value: "last7days", label: "Last 7 Days" },
  { value: "last30days", label: "Last 30 Days" },
  { value: "thisMonth", label: "This Month" },
  { value: "lastMonth", label: "Last Month" },
  { value: "thisQuarter", label: "This Quarter" },
  { value: "thisYear", label: "This Year" },
  { value: "custom", label: "Custom Range" },
];

const getPresetDates = (
  preset: string,
): { startDate: string; endDate: string } => {
  const today = new Date();
  const endDate = today.toISOString().split("T")[0];
  let startDate = endDate;

  switch (preset) {
    case "today":
      startDate = endDate;
      break;
    case "yesterday":
      const yesterday = new Date(today);
      yesterday.setDate(yesterday.getDate() - 1);
      startDate = yesterday.toISOString().split("T")[0];
      break;
    case "last7days":
      const last7 = new Date(today);
      last7.setDate(last7.getDate() - 7);
      startDate = last7.toISOString().split("T")[0];
      break;
    case "last30days":
      const last30 = new Date(today);
      last30.setDate(last30.getDate() - 30);
      startDate = last30.toISOString().split("T")[0];
      break;
    case "thisMonth":
      startDate = new Date(today.getFullYear(), today.getMonth(), 1)
        .toISOString()
        .split("T")[0];
      break;
    case "lastMonth":
      const lastMonth = new Date(today.getFullYear(), today.getMonth() - 1, 1);
      startDate = lastMonth.toISOString().split("T")[0];
      const lastMonthEnd = new Date(today.getFullYear(), today.getMonth(), 0);
      return {
        startDate,
        endDate: lastMonthEnd.toISOString().split("T")[0],
      };
    case "thisQuarter":
      const quarter = Math.floor(today.getMonth() / 3);
      startDate = new Date(today.getFullYear(), quarter * 3, 1)
        .toISOString()
        .split("T")[0];
      break;
    case "thisYear":
      startDate = new Date(today.getFullYear(), 0, 1)
        .toISOString()
        .split("T")[0];
      break;
    default:
      break;
  }

  return { startDate, endDate };
};

export const DateRangePicker = ({ value, onChange }: DateRangePickerProps) => {
  const [isCustom, setIsCustom] = useState(value.preset === "custom");

  const handlePresetChange = (preset: string) => {
    if (preset === "custom") {
      setIsCustom(true);
      onChange({ ...value, preset });
    } else {
      setIsCustom(false);
      const dates = getPresetDates(preset);
      onChange({ ...dates, preset });
    }
  };

  const handleCustomDateChange = (
    field: "startDate" | "endDate",
    date: string,
  ) => {
    onChange({ ...value, [field]: date });
  };

  const getDisplayText = () => {
    if (isCustom) {
      return `${value.startDate} to ${value.endDate}`;
    }
    return (
      PRESETS.find((p) => p.value === value.preset)?.label || "Select range"
    );
  };

  return (
    <Popover>
      <PopoverTrigger asChild>
        <Button
          variant="outline"
          className="w-[280px] justify-start text-left font-normal"
        >
          <Calendar className="mr-2 h-4 w-4" />
          {getDisplayText()}
        </Button>
      </PopoverTrigger>
      <PopoverContent className="w-auto p-4" align="end">
        <div className="space-y-4">
          <div>
            <Label>Preset Ranges</Label>
            <Select value={value.preset} onValueChange={handlePresetChange}>
              <SelectTrigger className="mt-2">
                <SelectValue placeholder="Select a preset" />
              </SelectTrigger>
              <SelectContent>
                {PRESETS.map((preset) => (
                  <SelectItem key={preset.value} value={preset.value}>
                    {preset.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          {isCustom && (
            <div className="space-y-2">
              <div>
                <Label>Start Date</Label>
                <Input
                  type="date"
                  value={value.startDate}
                  onChange={(e) =>
                    handleCustomDateChange("startDate", e.target.value)
                  }
                  className="mt-1"
                />
              </div>
              <div>
                <Label>End Date</Label>
                <Input
                  type="date"
                  value={value.endDate}
                  onChange={(e) =>
                    handleCustomDateChange("endDate", e.target.value)
                  }
                  className="mt-1"
                />
              </div>
            </div>
          )}

          <div className="flex justify-end gap-2">
            <Button
              variant="outline"
              size="sm"
              onClick={() => {
                const today = getPresetDates("last30days");
                onChange({ ...today, preset: "last30days" });
                setIsCustom(false);
              }}
            >
              Reset
            </Button>
          </div>
        </div>
      </PopoverContent>
    </Popover>
  );
};
