export type Practitioner = { id: string; name: string; title: string; specialty: string; category: string; image: string; experience: string; rating: string; bio: string; availability: string; languages: string; qualifications: string }
export const practitioners: Practitioner[] = [
  { id:'amara-okafor', name:'Dr. Amara Okafor', title:'General Practitioner', specialty:'Primary care & family health', category:'General Medicine', image:'/images/doctor-amara.jpg', experience:'8 years experience', rating:'4.9', bio:'A compassionate general practitioner focused on accessible, whole-person care and helping patients feel heard at every step.', availability:'Today, 2:30 PM', languages:'English, Igbo', qualifications:'MBBS, Family Medicine' },
  { id:'david-mensah', name:'Dr. David Mensah', title:'Internal Medicine Physician', specialty:'Adult health & chronic care', category:'Internal Medicine', image:'/images/doctor-david.jpg', experience:'12 years experience', rating:'4.8', bio:'Dedicated to thoughtful, evidence-informed adult care, with a particular interest in long-term health and prevention.', availability:'Tomorrow, 10:00 AM', languages:'English, Twi', qualifications:'MBChB, Internal Medicine' },
  { id:'sarah-adebayo', name:'Dr. Sarah Adebayo', title:'Mental Health Practitioner', specialty:'Mental wellness & support', category:'Mental Health', image:'/images/doctor-sarah.jpg', experience:'7 years experience', rating:'4.9', bio:'Creates a supportive space for conversations about mental wellbeing, stress, and navigating life’s challenges.', availability:'Today, 4:00 PM', languages:'English, Yoruba', qualifications:'MBBS, Psychiatry' },
  { id:'joseph-obi', name:'Dr. Joseph Obi', title:'Pediatrician', specialty:'Child & adolescent health', category:'Pediatrics', image:'/images/doctor-david.jpg', experience:'10 years experience', rating:'4.8', bio:'Works with families to support children’s growth, development, and everyday health concerns.', availability:'Friday, 9:00 AM', languages:'English, Igbo', qualifications:'MBBS, Pediatrics' },
]
export const articles = [
  {id:'everyday-wellness', tag:'WELLNESS', title:'Small habits, better health: where to begin', description:'Meaningful wellbeing starts with the little things you do every day.', read:'5 min read', date:'June 12, 2026', tone:'sage'},
  {id:'virtual-care', tag:'DIGITAL HEALTH', title:'How to make the most of a virtual consultation', description:'A simple guide to preparing for a more productive conversation with your practitioner.', read:'4 min read', date:'May 28, 2026', tone:'peach'},
  {id:'mental-wellbeing', tag:'MENTAL WELLBEING', title:'Making space for your mental wellbeing', description:'A gentle reminder that taking care of your mind is part of taking care of your health.', read:'6 min read', date:'May 14, 2026', tone:'lavender'},
]
export const appointments = [
  {id:'APT-1042', person:'Dr. Amara Okafor', kind:'General consultation', date:'Thursday, 24 Dec 2026', time:'10:30 AM', status:'Upcoming'},
  {id:'APT-1038', person:'Dr. Sarah Adebayo', kind:'Follow-up consultation', date:'Monday, 14 Dec 2026', time:'2:00 PM', status:'Completed'},
  {id:'APT-1024', person:'Dr. David Mensah', kind:'General consultation', date:'Wednesday, 02 Dec 2026', time:'11:00 AM', status:'Completed'},
]
export const patients = [
  {name:'Alex Morgan', id:'PT-2041', detail:'General consultation', date:'24 Dec 2026', status:'Upcoming'},
  {name:'Jamie Lee', id:'PT-1982', detail:'Follow-up', date:'23 Dec 2026', status:'Confirmed'},
  {name:'Taylor Brooks', id:'PT-1876', detail:'Wellness check', date:'21 Dec 2026', status:'Completed'},
]
export const applications = [
  {name:'Dr. Nia Williams', id:'APP-028', detail:'General Medicine', date:'20 Dec 2026', status:'Pending review'},
  {name:'Dr. Theo Bennett', id:'APP-027', detail:'Pediatrics', date:'19 Dec 2026', status:'Pending review'},
  {name:'Dr. Lina Chen', id:'APP-026', detail:'Mental Health', date:'17 Dec 2026', status:'Approved'},
]
