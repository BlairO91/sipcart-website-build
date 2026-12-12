import { useState } from "react";
import * as Popover from "@radix-ui/react-popover";
import { DayPicker } from "react-day-picker";
import { format, parseISO, startOfToday } from "date-fns";
import { CalendarDays, ChevronLeft, ChevronRight } from "lucide-react";

// Sip Cart branded date picker. Styles live in src/styles/build-your-bar.css
// (.byb-trigger, .byb-pop, .byb-cal__*), so import that stylesheet on any page using it.

type Props = {
  value: string; // "yyyy-MM-dd" or ""
  onChange: (value: string) => void;
  labelledBy?: string;
  placeholder?: string;
};

const BrandedDatePicker = ({ value, onChange, labelledBy, placeholder = "Choose a date" }: Props) => {
  const [open, setOpen] = useState(false);
  const selected = value ? parseISO(value) : undefined;

  return (
    <Popover.Root open={open} onOpenChange={setOpen}>
      <Popover.Trigger className="byb-trigger" aria-labelledby={labelledBy}>
        <span className={value ? "" : "byb-trigger__placeholder"}>{selected ? format(selected, "EEE, MMMM d, yyyy") : placeholder}</span>
        <CalendarDays size={18} className="byb-trigger__icon" />
      </Popover.Trigger>
      <Popover.Portal>
        <Popover.Content className="byb-pop byb-cal" align="start" sideOffset={6} collisionPadding={12}>
          <DayPicker
            mode="single"
            selected={selected}
            defaultMonth={selected}
            onSelect={(day) => {
              onChange(day ? format(day, "yyyy-MM-dd") : "");
              if (day) setOpen(false);
            }}
            disabled={{ before: startOfToday() }}
            showOutsideDays
            classNames={{
              months: "byb-cal__months",
              month: "byb-cal__month",
              caption: "byb-cal__caption",
              caption_label: "byb-cal__title",
              nav: "byb-cal__nav",
              nav_button: "byb-cal__navbtn",
              nav_button_previous: "byb-cal__prev",
              nav_button_next: "byb-cal__next",
              table: "byb-cal__table",
              head_row: "byb-cal__headrow",
              head_cell: "byb-cal__headcell",
              row: "byb-cal__row",
              cell: "byb-cal__cell",
              day: "byb-cal__day",
              day_selected: "is-selected",
              day_today: "is-today",
              day_outside: "is-outside",
              day_disabled: "is-disabled",
            }}
            components={{
              IconLeft: () => <ChevronLeft size={18} />,
              IconRight: () => <ChevronRight size={18} />,
            }}
          />
        </Popover.Content>
      </Popover.Portal>
    </Popover.Root>
  );
};

export default BrandedDatePicker;
