import type { ProfileSnapshot } from '../model/profile.types';

export const profileSnapshot: ProfileSnapshot = {
  asOf: '2026-08-25T15:00:00-03:00',
  name: 'Alex Thompson',
  email: 'alex.thompson@example.com',
  membershipLabel: 'Demo Profile',
  memberIdLabel: 'Sample ID: 88294',
  initials: 'AT',
  settings: [
    { id: 'security', kind: 'security', title: 'Account Security', description: 'Password, 2FA, connected devices' },
    { id: 'notifications', kind: 'notifications', title: 'Notification Settings', description: 'Alerts, emails, push notifications' },
    { id: 'support', kind: 'support', title: 'Help & Support', description: 'FAQs, contact us, troubleshooting' },
    { id: 'privacy', kind: 'privacy', title: 'Privacy Policy', description: 'Data usage, terms of service' },
  ],
};
