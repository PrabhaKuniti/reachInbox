import { Email } from "@/types/email";
import { CategoryBadge } from "./CategoryBadge";
import { formatDistanceToNow } from "date-fns";
import { Mail, MailOpen } from "lucide-react";
import { cn } from "@/lib/utils";

interface EmailListProps {
  emails: Email[];
  selectedEmailId?: string;
  onEmailSelect: (email: Email) => void;
}

export function EmailList({ emails, selectedEmailId, onEmailSelect }: EmailListProps) {
  return (
    <div className="flex flex-col divide-y divide-border">
      {emails.map((email) => (
        <button
          key={email.id}
          onClick={() => onEmailSelect(email)}
          className={cn(
            "flex flex-col gap-2 p-4 text-left transition-colors hover:bg-secondary/50",
            selectedEmailId === email.id && "bg-secondary",
            !email.read && "bg-accent/5"
          )}
        >
          <div className="flex items-start justify-between gap-2">
            <div className="flex items-center gap-2 min-w-0 flex-1">
              {email.read ? (
                <MailOpen className="h-4 w-4 text-muted-foreground flex-shrink-0" />
              ) : (
                <Mail className="h-4 w-4 text-accent flex-shrink-0" />
              )}
              <span className={cn(
                "font-medium truncate",
                !email.read && "text-accent"
              )}>
                {email.from}
              </span>
            </div>
            <span className="text-xs text-muted-foreground whitespace-nowrap">
              {formatDistanceToNow(email.date, { addSuffix: true })}
            </span>
          </div>
          
          <div className="flex items-center justify-between gap-2">
            <h3 className={cn(
              "font-semibold text-sm truncate flex-1",
              !email.read && "font-bold"
            )}>
              {email.subject}
            </h3>
            <CategoryBadge category={email.aiCategory} />
          </div>
          
          <p className="text-sm text-muted-foreground line-clamp-2">
            {email.body}
          </p>
          
          <div className="flex items-center gap-2 text-xs text-muted-foreground">
            <span className="px-2 py-0.5 rounded-full bg-muted">{email.folder}</span>
            <span>•</span>
            <span className="truncate">{email.accountId}</span>
          </div>
        </button>
      ))}
    </div>
  );
}
