export type FynchoFeature = {
  t: string;
  d: string;
};

export const features: FynchoFeature[] = [
  {
    t: 'Business Software',
    d: 'Give your business a professional online presence with its own address, full service menu, team profiles, gallery and contact details — a polished place customers can explore and book from at any time.',
  },
  {
    t: 'Online Booking',
    d: 'Let customers browse your services, choose a preferred team member and reserve genuinely available times online, without back-and-forth messages or manual scheduling.',
  },
  {
    t: 'Customer Management',
    d: 'Keep customer profiles, contact details, preferences and complete appointment history together, so your team has the context to deliver a personal experience on every visit.',
  },
  {
    t: 'Team Management',
    d: 'Manage team members, roles, working hours and availability so every booking is based on who can actually deliver the service — and when they are genuinely free.',
  },
  {
    t: 'Services',
    d: 'Create and manage your full service menu with clear descriptions, durations, pricing and add-ons, then connect each service to the right team members and availability.',
  },
  {
    t: 'Appointments',
    d: 'Manage bookings, appointment status, schedules, cancellations and reschedules from one calendar, keeping your team and customers aligned throughout the day.',
  },
  {
    t: 'Payments',
    d: 'Accept online payments and deposits as part of the booking experience, with requirements configured per service — every transaction stays connected to the right appointment and customer record.',
  },
  {
    t: 'Memberships',
    d: 'Offer memberships that give customers a reason to keep coming back, with member details and benefits stored on their profile so your team can recognise them at every visit.',
  },
  {
    t: 'Loyalty',
    d: 'Build stronger customer relationships with loyalty tracking that rewards repeat visits and keeps progress visible alongside each customer’s appointment history.',
  },
  {
    t: 'Reminders & Notifications',
    d: 'Keep customers and your team informed with automatic booking confirmations, appointment reminders and updates whenever a time, status or detail changes.',
  },
  {
    t: 'Reports & Revenue',
    d: 'Understand bookings, revenue and business activity through clear reports — track performance by day, week and service category, along with cancellations and rebookings.',
  },
  {
    t: 'Business Dashboard',
    d: 'Manage appointments, customers, services, team members and daily activity from one connected dashboard, with a live view of the day ahead and the numbers behind it.',
  },
];

export const HOMEPAGE_FEATURE_COUNT = 6;

export const homePageFeatures = features.slice(0, HOMEPAGE_FEATURE_COUNT);