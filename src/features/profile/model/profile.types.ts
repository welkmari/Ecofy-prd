export type ProfileSettingKind = 'security' | 'notifications' | 'support' | 'privacy';

export type ProfileSetting = {
  id: string;
  kind: ProfileSettingKind;
  title: string;
  description: string;
};

export type ProfileSnapshot = {
  asOf: string;
  name: string;
  email: string;
  membershipLabel: string;
  memberIdLabel: string;
  initials: string;
  settings: ProfileSetting[];
};

export type ProfileScreenState =
  | { status: 'loading' }
  | { status: 'empty' }
  | { status: 'error'; message: string }
  | { status: 'privacy' }
  | { status: 'ready'; profile: ProfileSnapshot }
  | { status: 'offline'; profile: ProfileSnapshot }
  | { status: 'stale'; profile: ProfileSnapshot };
