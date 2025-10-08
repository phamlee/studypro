// "use client";

// import * as React from "react";
// import { Calendar as CalendarIcon } from "lucide-react";
// import { DateRange } from "react-day-picker";

// import { cn } from "@/lib/utils";
// import { Button } from "@/components/ui/button";
// import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
// import { Calendar } from "@/components/ui/calendar";

// type DateRangePickerProps = {
//   value?: DateRange;
//   onChange?: (range: DateRange | undefined) => void;
//   className?: string;
// };

// export function DateRangePicker({ value, onChange, className }: DateRangePickerProps) {
//   const [date, setDate] = React.useState<DateRange | undefined>(value);

//   const handleSelect = (range: DateRange | undefined) => {
//     setDate(range);
//     onChange?.(range);
//   };

//   const presets = [
//     {
//       label: "Hôm nay",
//       range: { from: new Date(), to: new Date() },
//     },
//     {
//       label: "7 ngày qua",
//       range: {
//         from: new Date(new Date().setDate(new Date().getDate() - 6)),
//         to: new Date(),
//       },
//     },
//     {
//       label: "30 ngày qua",
//       range: {
//         from: new Date(new Date().setDate(new Date().getDate() - 29)),
//         to: new Date(),
//       },
//     },
//     {
//       label: "Tháng này",
//       range: {
//         from: new Date(new Date().getFullYear(), new Date().getMonth(), 1),
//         to: new Date(),
//       },
//     },
//   ];

//   return (
//     <div className={cn("flex flex-col gap-2", className)}>
//       <Popover>
//         <PopoverTrigger asChild>
//           <Button id="date" variant="outline" className={cn("justify-start text-left font-normal w-[280px]", !date && "text-muted-foreground")}>
//             <CalendarIcon className="mr-2 h-4 w-4" />
//             {date?.from ? (
//               date.to ? (
//                 <>
//                   {format(date.from, "dd/MM/yyyy")} - {format(date.to, "dd/MM/yyyy")}
//                 </>
//               ) : (
//                 format(date.from, "dd/MM/yyyy")
//               )
//             ) : (
//               <span>Chọn khoảng ngày</span>
//             )}
//           </Button>
//         </PopoverTrigger>
//         <PopoverContent className="flex flex-col gap-3 w-auto p-2">
//           <div className="grid grid-cols-2 gap-2">
//             {presets.map((p) => (
//               <Button key={p.label} size="sm" variant="secondary" onClick={() => handleSelect(p.range)}>
//                 {p.label}
//               </Button>
//             ))}
//           </div>

//           <Calendar initialFocus mode="range" defaultMonth={date?.from} selected={date} onSelect={handleSelect} numberOfMonths={2} />
//         </PopoverContent>
//       </Popover>
//     </div>
//   );
// }
