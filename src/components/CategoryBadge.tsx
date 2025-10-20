import { EmailCategory } from "@/types/email";
import { Badge } from "@/components/ui/badge";
import { CheckCircle2, Calendar, XCircle, AlertTriangle, Clock } from "lucide-react";

interface CategoryBadgeProps {
  category: EmailCategory;
}

const categoryConfig = {
  'Interested': {
    color: 'bg-success text-success-foreground',
    icon: CheckCircle2
  },
  'Meeting Booked': {
    color: 'bg-meeting-booked text-white',
    icon: Calendar
  },
  'Not Interested': {
    color: 'bg-not-interested text-white',
    icon: XCircle
  },
  'Spam': {
    color: 'bg-spam text-white',
    icon: AlertTriangle
  },
  'Out of Office': {
    color: 'bg-out-of-office text-white',
    icon: Clock
  },
  'Uncategorized': {
    color: 'bg-muted text-muted-foreground',
    icon: Clock
  }
};

export function CategoryBadge({ category }: CategoryBadgeProps) {
  const config = categoryConfig[category];
  const Icon = config.icon;

  return (
    <Badge className={`${config.color} flex items-center gap-1 px-2 py-1`}>
      <Icon className="h-3 w-3" />
      <span className="text-xs font-medium">{category}</span>
    </Badge>
  );
}
