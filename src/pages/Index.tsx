import { useState, useMemo } from "react";
import { Email, EmailCategory } from "@/types/email";
import { mockEmails } from "@/lib/mockData";
import { EmailList } from "@/components/EmailList";
import { EmailDetail } from "@/components/EmailDetail";
import { SearchBar } from "@/components/SearchBar";
import { Inbox, Activity } from "lucide-react";
import { Card } from "@/components/ui/card";

const Index = () => {
  const [emails] = useState<Email[]>(mockEmails);
  const [selectedEmail, setSelectedEmail] = useState<Email | null>(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [filters, setFilters] = useState<{
    account?: string;
    folder?: string;
    category?: EmailCategory;
  }>({});

  const filteredEmails = useMemo(() => {
    return emails.filter((email) => {
      // Search filter
      if (searchQuery) {
        const query = searchQuery.toLowerCase();
        const matchesSearch = 
          email.subject.toLowerCase().includes(query) ||
          email.body.toLowerCase().includes(query) ||
          email.from.toLowerCase().includes(query);
        if (!matchesSearch) return false;
      }

      // Account filter
      if (filters.account && email.accountId !== filters.account) {
        return false;
      }

      // Folder filter
      if (filters.folder && email.folder !== filters.folder) {
        return false;
      }

      // Category filter
      if (filters.category && email.aiCategory !== filters.category) {
        return false;
      }

      return true;
    });
  }, [emails, searchQuery, filters]);

  const uniqueAccounts = Array.from(new Set(emails.map(e => e.accountId)));
  const uniqueFolders = Array.from(new Set(emails.map(e => e.folder)));

  const stats = useMemo(() => {
    const interested = emails.filter(e => e.aiCategory === 'Interested').length;
    const meetingBooked = emails.filter(e => e.aiCategory === 'Meeting Booked').length;
    const unread = emails.filter(e => !e.read).length;
    
    return { interested, meetingBooked, unread, total: emails.length };
  }, [emails]);

  return (
    <div className="flex flex-col h-screen bg-background">
      {/* Header */}
      <header className="border-b border-border bg-card px-6 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="h-10 w-10 rounded-lg bg-accent flex items-center justify-center">
              <Inbox className="h-6 w-6 text-accent-foreground" />
            </div>
            <div>
              <h1 className="text-2xl font-bold">ReachInbox Onebox</h1>
              <p className="text-sm text-muted-foreground">Real-Time AI Email Management</p>
            </div>
          </div>
          
          <div className="flex items-center gap-2">
            <Card className="px-4 py-2 flex items-center gap-2 bg-accent/10 border-accent/20">
              <Activity className="h-4 w-4 text-accent animate-pulse" />
              <span className="text-sm font-medium">Live Sync Active</span>
            </Card>
          </div>
        </div>
      </header>

      {/* Stats Bar */}
      <div className="border-b border-border bg-card px-6 py-3">
        <div className="flex items-center gap-6">
          <div className="flex items-center gap-2">
            <span className="text-sm text-muted-foreground">Total:</span>
            <span className="font-semibold">{stats.total}</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="text-sm text-muted-foreground">Unread:</span>
            <span className="font-semibold text-accent">{stats.unread}</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="text-sm text-muted-foreground">Interested:</span>
            <span className="font-semibold text-success">{stats.interested}</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="text-sm text-muted-foreground">Meetings:</span>
            <span className="font-semibold text-meeting-booked">{stats.meetingBooked}</span>
          </div>
        </div>
      </div>

      {/* Search Bar */}
      <div className="border-b border-border bg-card px-6 py-4">
        <SearchBar
          onSearch={setSearchQuery}
          onFilterChange={setFilters}
          accounts={uniqueAccounts}
          folders={uniqueFolders}
        />
      </div>

      {/* Main Content */}
      <div className="flex flex-1 overflow-hidden">
        {/* Email List */}
        <div className="w-1/3 border-r border-border overflow-auto bg-card">
          <EmailList
            emails={filteredEmails}
            selectedEmailId={selectedEmail?.id}
            onEmailSelect={setSelectedEmail}
          />
        </div>

        {/* Email Detail */}
        <div className="flex-1 overflow-hidden bg-background">
          {selectedEmail ? (
            <EmailDetail email={selectedEmail} />
          ) : (
            <div className="flex items-center justify-center h-full">
              <div className="text-center">
                <Inbox className="h-16 w-16 text-muted-foreground mx-auto mb-4" />
                <h3 className="text-lg font-semibold mb-2">No email selected</h3>
                <p className="text-sm text-muted-foreground">
                  Select an email from the list to view its contents
                </p>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Index;
