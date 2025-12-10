// import { BusIcon, Snowflake, MapPin, Clock, Repeat } from "lucide-react";
// import { Bus } from "../types";   // adjust path if needed

// interface BusCardProps {
//   bus: Bus;
//   index: number;
// }

// const BusCard = ({ bus, index }: BusCardProps)
//   return (
//     <div 
//       className="bg-card rounded-xl border border-border p-4 hover:shadow-lg hover:border-primary/30 transition-all duration-300 animate-slide-up"
//       style={{ animationDelay: `${index * 0.1}s` }}
//     >
//       <div className="flex items-start justify-between mb-3">
//         <div className="flex items-center gap-3">
//           <div className={`p-2 rounded-lg ${bus.type === 'AC' ? 'bg-primary/10 text-primary' : 'bg-secondary/10 text-secondary'}`}>
//             <BusIcon className="h-5 w-5" />
//           </div>
//           <div>
//             <h3 className="font-bold text-foreground">{bus.busNumber}</h3>
//             <p className="text-sm text-muted-foreground">{bus.route}</p>
//           </div>
//         </div>
//         {bus.type === 'AC' && (
//           <div className="flex items-center gap-1 px-2 py-1 bg-primary/10 rounded-full">
//             <Snowflake className="h-3 w-3 text-primary" />
//             <span className="text-xs font-medium text-primary">AC</span>
//           </div>
//         )}
//       </div>

//       <div className="space-y-2">
//         <div className="flex items-center gap-2 text-sm">
//           <MapPin className="h-4 w-4 text-muted-foreground" />
//           <span className="text-foreground">{bus.from}</span>
//           <span className="text-muted-foreground">→</span>
//           <span className="text-foreground">{bus.to}</span>
//         </div>

//         <div className="flex items-center gap-4">
//           <div className="flex items-center gap-2 text-sm">
//             <Clock className="h-4 w-4 text-muted-foreground" />
//             <span className="text-muted-foreground">{bus.timing}</span>
//           </div>
//           <div className="flex items-center gap-2 text-sm">
//             <Repeat className="h-4 w-4 text-muted-foreground" />
//             <span className="text-muted-foreground">{bus.frequency}</span>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// ;

// export default BusCard;





import { BusIcon, Snowflake, MapPin, Clock, Repeat } from "lucide-react";
import { Bus } from "../integrations/supabase/types";

interface BusCardProps {
  bus: Bus;
  index: number;
}

const BusCard = ({ bus, index }: BusCardProps) => {
  return (
    <div
      className="bg-card rounded-xl border border-border p-4 hover:shadow-lg hover:border-primary/30 transition-all duration-300 animate-slide-up"
      style={{ animationDelay: `${index * 0.1}s` }}
    >
      <div className="flex items-start justify-between mb-3">
        <div className="flex items-center gap-3">
          <div className={`p-2 rounded-lg ${
            bus.type === 'AC'
              ? 'bg-primary/10 text-primary'
              : 'bg-secondary/10 text-secondary'
          }`}>
            <BusIcon className="h-5 w-5" />
          </div>
          <div>
            <h3 className="font-bold text-foreground">{bus.busNumber}</h3>
            <p className="text-sm text-muted-foreground">{bus.route}</p>
          </div>
        </div>

        {bus.type === 'AC' && (
          <div className="flex items-center gap-1 px-2 py-1 bg-primary/10 rounded-full">
            <Snowflake className="h-3 w-3 text-primary" />
            <span className="text-xs font-medium text-primary">AC</span>
          </div>
        )}
      </div>

      <div className="space-y-2">
        <div className="flex items-center gap-2 text-sm">
          <MapPin className="h-4 w-4 text-muted-foreground" />
          <span className="text-foreground">{bus.from}</span>
          <span className="text-muted-foreground">→</span>
          <span className="text-foreground">{bus.to}</span>
        </div>

        <div className="flex items-center gap-4">
          <div className="flex items-center gap-2 text-sm">
            <Clock className="h-4 w-4 text-muted-foreground" />
            <span className="text-muted-foreground">{bus.timing}</span>
          </div>

          <div className="flex items-center gap-2 text-sm">
            <Repeat className="h-4 w-4 text-muted-foreground" />
            <span className="text-muted-foreground">{bus.frequency}</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default BusCard;
