import {
  ClipboardList,
  Clock,
  Loader,
  CircleCheck,
} from "lucide-react";

function SummaryCards({ summary }) {
  const cards = [
    {
      title: "Total Tasks",
      value: summary.total,
      icon: ClipboardList,
      color: "text-violet-600",
      bg: "bg-violet-100",
    },
    {
      title: "Pending",
      value: summary.pending,
      icon: Clock,
      color: "text-amber-600",
      bg: "bg-amber-100",
    },
    {
      title: "In Progress",
      value: summary.inProgress,
      icon: Loader,
      color: "text-blue-600",
      bg: "bg-blue-100",
    },
    {
      title: "Completed",
      value: summary.completed,
      icon: CircleCheck,
      color: "text-emerald-600",
      bg: "bg-emerald-100",
    },
  ];

  return (
    <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mt-8">
      {cards.map((card) => {
        const Icon = card.icon;

        return (
          <div
            key={card.title}
            className="bg-white border border-slate-200 rounded-2xl p-4 sm:p-6 shadow-sm hover:shadow-md transition-all duration-300"
          >
            <div
              className={`w-11 h-11 rounded-xl flex items-center justify-center ${card.bg}`}
            >
              <Icon size={23} className={card.color} />
            </div>

            <p className="text-sm font-medium text-slate-500 mt-5">
              {card.title}
            </p>

            <h2 className="text-3xl font-bold text-slate-900 mt-1">
              {card.value}
            </h2>
          </div>
        );
      })}
    </div>
  );
}

export default SummaryCards;