import { Email } from "@/types/email";

export const mockEmails: Email[] = [
  {
    id: "1",
    accountId: "sales@reachinbox.com",
    folder: "INBOX",
    subject: "Re: Product Demo Request",
    body: "Hi Team,\n\nThank you for reaching out! I'm very interested in seeing a demo of your product. Our team has been looking for a solution like this for months.\n\nWould next Tuesday at 2 PM work for a 30-minute call?\n\nBest regards,\nJohn Smith\nCTO, TechCorp Inc.",
    from: "john.smith@techcorp.com",
    to: ["sales@reachinbox.com"],
    date: new Date(Date.now() - 2 * 60 * 60 * 1000),
    aiCategory: "Interested",
    indexedAt: new Date(Date.now() - 2 * 60 * 60 * 1000),
    read: false
  },
  {
    id: "2",
    accountId: "sales@reachinbox.com",
    folder: "INBOX",
    subject: "Meeting Confirmed: Product Walkthrough",
    body: "Hi,\n\nThis is to confirm our meeting scheduled for tomorrow at 3 PM EST.\n\nMeeting Link: https://meet.google.com/abc-defg-hij\n\nLooking forward to it!\n\nSarah Johnson\nVP of Engineering",
    from: "sarah.johnson@startup.io",
    to: ["sales@reachinbox.com"],
    date: new Date(Date.now() - 5 * 60 * 60 * 1000),
    aiCategory: "Meeting Booked",
    indexedAt: new Date(Date.now() - 5 * 60 * 60 * 1000),
    read: false
  },
  {
    id: "3",
    accountId: "sales@reachinbox.com",
    folder: "INBOX",
    subject: "Re: Enterprise Plan Inquiry",
    body: "Thanks for the information, but we've decided to go with a different solution that better fits our current needs.\n\nBest of luck!\nMike Davis",
    from: "mike.davis@enterprise.com",
    to: ["sales@reachinbox.com"],
    date: new Date(Date.now() - 8 * 60 * 60 * 1000),
    aiCategory: "Not Interested",
    indexedAt: new Date(Date.now() - 8 * 60 * 60 * 1000),
    read: true
  },
  {
    id: "4",
    accountId: "sales@reachinbox.com",
    folder: "INBOX",
    subject: "🎉 SPECIAL OFFER: Get 90% OFF Now!!!",
    body: "CLICK HERE NOW!!! Limited time offer! Get rich quick! Nigerian prince needs your help!\n\nSend money to claim your prize!",
    from: "totallylegit@spammer.com",
    to: ["sales@reachinbox.com"],
    date: new Date(Date.now() - 12 * 60 * 60 * 1000),
    aiCategory: "Spam",
    indexedAt: new Date(Date.now() - 12 * 60 * 60 * 1000),
    read: true
  },
  {
    id: "5",
    accountId: "support@reachinbox.com",
    folder: "INBOX",
    subject: "Out of Office: Re: Support Request",
    body: "Thank you for your email. I am currently out of office until January 15th with limited access to email.\n\nFor urgent matters, please contact support@company.com\n\nBest regards,\nEmily Chen",
    from: "emily.chen@client.com",
    to: ["support@reachinbox.com"],
    date: new Date(Date.now() - 24 * 60 * 60 * 1000),
    aiCategory: "Out of Office",
    indexedAt: new Date(Date.now() - 24 * 60 * 60 * 1000),
    read: true
  },
  {
    id: "6",
    accountId: "sales@reachinbox.com",
    folder: "INBOX",
    subject: "Quick question about pricing",
    body: "Hi there,\n\nI came across your website and I'm curious about your enterprise pricing. We're a team of 50 people.\n\nCould you share more details about volume discounts?\n\nThanks!\nAlex Rodriguez\nHead of Operations",
    from: "alex.r@fastgrowth.com",
    to: ["sales@reachinbox.com"],
    date: new Date(Date.now() - 1 * 60 * 60 * 1000),
    aiCategory: "Interested",
    indexedAt: new Date(Date.now() - 1 * 60 * 60 * 1000),
    read: false
  },
  {
    id: "7",
    accountId: "sales@reachinbox.com",
    folder: "INBOX",
    subject: "Calendar Invite: Product Demo - Friday 10 AM",
    body: "You're invited to a meeting!\n\nProduct Demo Session\nFriday, January 12, 2025\n10:00 AM - 10:30 AM EST\n\nJoin Zoom Meeting: https://zoom.us/j/123456789\n\nSee you there!\nTom Wilson",
    from: "tom.wilson@bigco.com",
    to: ["sales@reachinbox.com"],
    date: new Date(Date.now() - 3 * 60 * 60 * 1000),
    aiCategory: "Meeting Booked",
    indexedAt: new Date(Date.now() - 3 * 60 * 60 * 1000),
    read: false
  },
  {
    id: "8",
    accountId: "sales@reachinbox.com",
    folder: "INBOX",
    subject: "Integration with Salesforce",
    body: "Hello,\n\nWe're currently evaluating email automation tools. Does your platform integrate with Salesforce?\n\nThis is a critical requirement for us. If yes, I'd love to schedule a technical deep-dive.\n\nRegards,\nPriya Patel\nSenior Product Manager",
    from: "priya.patel@saascompany.io",
    to: ["sales@reachinbox.com"],
    date: new Date(Date.now() - 30 * 60 * 1000),
    aiCategory: "Interested",
    indexedAt: new Date(Date.now() - 30 * 60 * 1000),
    read: false
  }
];
