import type { DashboardData } from "@/types";

/** Invented content for demo mode. None of these people or companies are real. */
export const demoDashboard: DashboardData = {
  workspaceName: "Harbor & Finch (sample)",
  dateLabel: "Tuesday, March 9",
  now: 10.75,
  emails: [
    {
      id: "e1",
      sender: "Priya Raman",
      subject: "Signed copy of the cleaning contract",
      preview: "Can you confirm who countersigns before it goes back to the supplier?",
      receivedAt: "10:12 AM",
      priority: "high",
    },
    {
      id: "e2",
      sender: "Marcus Oyelaran",
      subject: "Interview panel for Thursday",
      preview: "We still need a third person and a room for the 2 PM slot.",
      receivedAt: "9:47 AM",
      priority: "high",
    },
    {
      id: "e3",
      sender: "Elena Costa",
      subject: "Travel for the Denver visit",
      preview: "Two flight options attached. The earlier one is held until 5 PM today.",
      receivedAt: "9:05 AM",
      priority: "normal",
    },
    {
      id: "e4",
      sender: "Building Services",
      subject: "Elevator maintenance on Friday",
      preview: "The east elevator will be out of service from 7 AM to noon.",
      receivedAt: "8:31 AM",
      priority: "low",
    },
  ],
  events: [
    { id: "c1", title: "Operations check-in", start: 9, end: 9.5, location: "Room 2" },
    { id: "c2", title: "Supplier review", start: 10.5, end: 11.5, location: "Video call" },
    { id: "c3", title: "Budget planning", start: 13, end: 14, location: "Boardroom" },
    { id: "c4", title: "New starter welcome", start: 15, end: 15.75, location: "Lobby" },
    { id: "c5", title: "Weekly wrap-up", start: 16.5, end: 17, location: "Room 2" },
  ],
  tasks: [
    {
      id: "t1",
      title: "Send February expense report to Finance",
      department: "Finance",
      dueLabel: "Friday",
      overdue: true,
    },
    {
      id: "t2",
      title: "Renew parking permits",
      department: "Facilities",
      dueLabel: "Yesterday",
      overdue: true,
    },
    {
      id: "t3",
      title: "Book a room for Thursday's interviews",
      department: "People",
      dueLabel: "Today",
      overdue: false,
    },
    {
      id: "t4",
      title: "Prepare the budget planning agenda",
      department: "Finance",
      dueLabel: "Today",
      overdue: false,
    },
    {
      id: "t5",
      title: "Order badges for two new starters",
      department: "People",
      dueLabel: "Tomorrow",
      overdue: false,
    },
  ],
  departments: [
    { id: "d1", name: "Operations", openTasks: 14, overdueTasks: 0 },
    { id: "d2", name: "Finance", openTasks: 11, overdueTasks: 1 },
    { id: "d3", name: "People", openTasks: 9, overdueTasks: 0 },
    { id: "d4", name: "Facilities", openTasks: 6, overdueTasks: 1 },
    { id: "d5", name: "Legal", openTasks: 3, overdueTasks: 0 },
  ],
  documents: [
    { id: "f1", title: "Cleaning contract 2027", owner: "Priya Raman", waitingFor: "Signature" },
    { id: "f2", title: "Travel policy, revision 4", owner: "Elena Costa", waitingFor: "Approval" },
    { id: "f3", title: "Q1 board pack", owner: "Marcus Oyelaran", waitingFor: "Your review" },
  ],
  suggestions: [
    {
      id: "s1",
      title: "Confirm the earlier Denver flight before 5 PM",
      reason: "Elena's email says the hold ends today.",
    },
    {
      id: "s2",
      title: "Book a room for the 2 PM interview on Thursday",
      reason: "Marcus asked for one, and it matches a task due today.",
    },
  ],
};
