export type ProfileSettingKind = 'security' | 'notifications' | 'support' | 'privacy';

export type ProfileSetting = {
  id: string;
  kind: ProfileSettingKind;
  title: string;
  description: string;
};

export type ProfileSnapshot = {
  name: string;
  email: string;
  membershipLabel: string;
  memberIdLabel: string;
  initials: string;
  settings: ProfileSetting[];
};
