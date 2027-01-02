import { teamMembers as archivedProfiles } from './legacy-techspace/team';

export const departments = [
  { id: 'engineering', name: 'Engineering', icon: 'code', mission: 'Guide technical experiments and help students turn ideas into working software.' },
  { id: 'design', name: 'Design', icon: 'pen', mission: 'Shape the club’s visual identity and design clear, usable experiences.' },
  { id: 'management', name: 'Management', icon: 'calendar', mission: 'Coordinate the club’s activities and day-to-day operations.' },
  { id: 'outreach', name: 'External Affairs & Outreach', icon: 'people', mission: 'Build external relationships and connect students with the club.' },
  { id: 'social-media', name: 'Social Media', icon: 'play', mission: 'Share the club’s work and keep its community informed.' },
  { id: 'documentation', name: 'Documentation', icon: 'page', mission: 'Document the club’s activities and report on its initiatives.' },
] as const;

type Department = typeof departments[number]['id'];
type RosterEntry = { id: string; name: string; role: string; department: Department | 'executive' };

const roster: RosterEntry[] = [
  { id: 'harsh-wardhan', name: 'Harsh Wardhan', role: 'President', department: 'executive' },
  { id: 'aryan-tyagi', name: 'Aryan Tyagi', role: 'Vice President', department: 'executive' },
  { id: 'javin', name: 'Javin', role: 'Management', department: 'management' },
  { id: 'vansh-kumar', name: 'Vansh Kumar', role: 'Documentation and Reporting Lead', department: 'documentation' },
  { id: 'aryan-tailor', name: 'Aryan Tailor', role: 'Tech Lead', department: 'engineering' },
  { id: 'ananay', name: 'Ananay', role: 'Co-Tech Lead', department: 'engineering' },
  { id: 'shreyansi', name: 'Shreyansi', role: 'Social Media Lead', department: 'social-media' },
  { id: 'kinjal-suneja', name: 'Kinjal Suneja', role: 'Social Media Co-Lead', department: 'social-media' },
  { id: 'aman-yadav', name: 'Aman Yadav', role: 'Design Lead', department: 'design' },
  { id: 'navyanshi', name: 'Navyanshi', role: 'Design Co-Lead', department: 'design' },
  { id: 'piyush-kumar', name: 'Piyush Kumar', role: 'External Affairs and Relation Lead', department: 'outreach' },
  { id: 'aryan-tathagat', name: 'Tathagat Aryan', role: 'Membership & Outreach', department: 'outreach' },
];

export const teamMembers = roster.map((member) => {
  const profile = archivedProfiles.find(({ id }) => id === member.id);
  return { ...member, focusArea: profile?.focusArea, links: profile?.links ?? {} };
});

export type Member = typeof teamMembers[number];

export const leadership = teamMembers.filter(({ department }) => department === 'executive');
