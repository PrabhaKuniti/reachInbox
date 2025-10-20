import { Email } from "@/types/email";
import { CategoryBadge } from "./CategoryBadge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Sparkles, Copy, Check } from "lucide-react";
import { format } from "date-fns";
import { useState } from "react";
import { useToast } from "@/hooks/use-toast";

interface EmailDetailProps {
  email: Email;
}

const suggestedReplies: Record<string, string> = {
  'Interested': "Hi [Name],\n\nThank you for your interest! I'd be delighted to schedule a demo at your convenience.\n\nWe have availability:\n• Tuesday at 2 PM EST\n• Wednesday at 10 AM EST\n• Thursday at 3 PM EST\n\nWhich time works best for you? I'll send a calendar invite with the meeting link.\n\nLooking forward to showing you what we can do!\n\nBest regards,\n[Your Name]",
  'Meeting Booked': "Hi [Name],\n\nPerfect! I've confirmed our meeting for [Date] at [Time].\n\nI'll send a calendar invite shortly with the meeting link and agenda.\n\nIn the meantime, feel free to check out our [resource] to get familiar with the platform.\n\nSee you soon!\n\nBest,\n[Your Name]",
  'Not Interested': "Hi [Name],\n\nThank you for letting me know. I completely understand.\n\nIf your needs change in the future, please don't hesitate to reach out. We're always here to help.\n\nWishing you the best!\n\n[Your Name]",
};

export function EmailDetail({ email }: EmailDetailProps) {
  const [showSuggestion, setShowSuggestion] = useState(false);
  const [copied, setCopied] = useState(false);
  const { toast } = useToast();

  const suggestedReply = suggestedReplies[email.aiCategory] || 
    "Hi [Name],\n\nThank you for your email. I'll get back to you shortly with more information.\n\nBest regards,\n[Your Name]";

  const handleCopy = () => {
    navigator.clipboard.writeText(suggestedReply);
    setCopied(true);
    toast({
      title: "Copied to clipboard",
      description: "The suggested reply has been copied.",
    });
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="flex flex-col h-full">
      <div className="border-b border-border p-6 bg-card">
        <div className="flex items-start justify-between gap-4 mb-4">
          <div className="flex-1 min-w-0">
            <h2 className="text-2xl font-bold mb-2">{email.subject}</h2>
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <span className="font-medium text-foreground">{email.from}</span>
              <span>→</span>
              <span>{email.to.join(", ")}</span>
            </div>
          </div>
          <CategoryBadge category={email.aiCategory} />
        </div>
        
        <div className="flex items-center gap-4 text-sm text-muted-foreground">
          <span>{format(email.date, "PPP 'at' p")}</span>
          <span>•</span>
          <span className="px-2 py-0.5 rounded-full bg-secondary text-secondary-foreground">
            {email.folder}
          </span>
        </div>
      </div>

      <div className="flex-1 overflow-auto p-6">
        <div className="prose prose-sm max-w-none">
          <div className="whitespace-pre-wrap text-foreground">{email.body}</div>
        </div>
      </div>

      <div className="border-t border-border p-6 bg-card">
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center gap-2">
            <Sparkles className="h-5 w-5 text-accent" />
            <h3 className="font-semibold">AI-Powered Suggested Reply</h3>
          </div>
          <Button 
            variant="outline" 
            size="sm"
            onClick={() => setShowSuggestion(!showSuggestion)}
          >
            {showSuggestion ? "Hide" : "Show"} Suggestion
          </Button>
        </div>

        {showSuggestion && (
          <Card className="p-4 bg-accent/5 border-accent/20">
            <div className="flex items-start justify-between gap-4 mb-3">
              <p className="text-xs text-muted-foreground">
                Generated using RAG with product knowledge base
              </p>
              <Button
                variant="ghost"
                size="sm"
                onClick={handleCopy}
                className="h-8"
              >
                {copied ? (
                  <Check className="h-4 w-4" />
                ) : (
                  <Copy className="h-4 w-4" />
                )}
              </Button>
            </div>
            <div className="whitespace-pre-wrap text-sm text-foreground">
              {suggestedReply}
            </div>
          </Card>
        )}
      </div>
    </div>
  );
}
