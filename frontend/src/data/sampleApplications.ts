import type { Application } from '../types/application'

export const sampleApplications: Application[] = [
  { id: '1', company: 'Northwind Labs', position: 'Frontend Engineer', date: 'Nov 27', status: 'Wishlist' },
  { id: '2', company: 'Fieldnote', position: 'Product Engineer', date: 'Nov 26', status: 'Wishlist' },
  { id: '3', company: 'Juniper Pay', position: 'React Developer', date: 'Nov 22', status: 'Wishlist' },
  { id: '4', company: 'Kestrel Analytics', position: 'Senior Frontend Engineer', date: 'Nov 25', status: 'Applied' },
  { id: '5', company: 'Bluefin Logistics', position: 'Full-stack Developer', date: 'Nov 21', status: 'Applied' },
  { id: '6', company: 'Lumen Health', position: 'UI Engineer', date: 'Nov 19', status: 'Applied' },
  { id: '7', company: 'Orbit Studio', position: 'Design Engineer', date: 'Nov 18', status: 'Applied' },
  { id: '8', company: 'Granite Systems', position: 'Software Engineer II', date: 'Nov 14', status: 'Applied' },
  {
    id: '9',
    company: 'Atlas Robotics',
    position: 'Frontend Engineer',
    date: 'Nov 12',
    status: 'Interview',
    url: 'https://example.com/careers/frontend-engineer',
    description:
      'Frontend Engineer — Operator Dashboard\n\nAtlas Robotics builds autonomous robots for warehouses. You will join a team of five building the web dashboard operators use to monitor and control the fleet.\n\nWhat you will do\n- Build real-time views of robot positions and status (WebSockets)\n- Own the 3D floor map (Three.js / WebGL)\n- Work closely with hardware, design and support\n\nWhat we look for\n- 4+ years with React and TypeScript\n- Solid CSS and accessibility basics\n- Experience consuming REST APIs\n- Comfortable with Git and code review\n\nHybrid, 2 office days per week.',
    notes: [
      {
        id: 'n1',
        value: 'Recruiter: first call went well. Technical interview Thu Dec 4, 14:00 — 60 min, live coding in React.',
        createdAt: '2026-11-28T10:00:00',
      },
    ],
  },
  { id: '10', company: 'Meridian Bank', position: 'React Engineer', date: 'Nov 10', status: 'Interview' },
  { id: '11', company: 'Halcyon Travel', position: 'Web Developer', date: 'Nov 6', status: 'Interview' },
  { id: '12', company: 'Copperleaf', position: 'Frontend Developer', date: 'Nov 3', status: 'Offer' },
  { id: '13', company: 'Tidewater Media', position: 'Senior UI Developer', date: 'Oct 30', status: 'Rejected' },
  { id: '14', company: 'Quarry Cloud', position: 'Frontend Engineer', date: 'Oct 28', status: 'Rejected' },
]
