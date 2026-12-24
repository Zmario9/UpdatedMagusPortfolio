export type ContactAccent = 'primary' | 'secondary' | 'muted';

export interface ContactChannel {
  readonly id: string;
  readonly label: string;
  readonly value: string;
  readonly icon: string;
  readonly accent: ContactAccent;
  readonly href?: string;
  readonly copyValue?: string;
}

export const CONTACTS_DATA: readonly ContactChannel[] = [
  {
    id: 'whatsapp',
    label: 'WhatsApp',
    value: '+58 04145306381',
    icon: 'chat',
    accent: 'primary',
    href: 'https://wa.me/584145306381',
  },
  {
    id: 'discord',
    label: 'Discord',
    value: 'thelostmagician',
    icon: 'forum',
    accent: 'secondary',
    copyValue: 'thelostmagician',
  },
//   {
//     id: 'fiverr',
//     label: 'Fiverr',
//     value: 'Link pronto...',
//     icon: 'work',
//     accent: 'muted',
//   },
   {
    id: 'linkedin',
    label: 'LinkedIn',
    value: 'Visítame!',
    icon: 'work',
    accent: 'muted',
    href: 'https://www.linkedin.com/in/jose-manuel-correa-castro-69491321a/'
   }
];