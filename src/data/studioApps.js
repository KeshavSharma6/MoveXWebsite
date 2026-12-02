import { studioConfig } from './studioConfig'

// Central registry for all MoveXLabs in-house apps shown on /apps.
export const studioApps = [
  {
    id: 'soquit',
    slot: '01',
    name: 'SoQuit',
    status: 'Live · v2.1',
    platform: 'Android',
    tagline: 'Quit smoking, one day at a time.',
    description:
      'Offline-first habit companion helping users track smoke-free streaks, understand craving patterns by hour of day, and watch real health and financial milestones add up—without guilt mechanics, account walls, or ad trackers.',
    icon: '/soquit-logo.webp',
    iconAlt: 'SoQuit app icon showing pixel-art golden lock and eye mark',
    storeUrl: studioConfig.playStoreSoquitUrl,
    storeLabel: 'View on Google Play',
    caseStudyPath: '/work/soquit',
    highlights: ['Offline SQLite', '60fps Reanimated', 'Zero trackers'],
    isPlaceholder: false
  },
  {
    id: 'pomodono',
    slot: '02',
    name: 'PomoDono',
    status: 'Live',
    platform: 'Android',
    tagline: 'Fullscreen Pomodoro timer, tasks, streaks & a growing garden.',
    description:
      'Distraction-free fullscreen focus timer built around deep-work sessions, task lists, daily streaks, and a calming visual garden that grows as you complete focused blocks.',
    icon: '/pomodono-logo.webp',
    iconAlt: 'PomoDono fullscreen Pomodoro & todo app icon',
    storeUrl: 'https://play.google.com/store/apps/details?id=com.theonewhobuilt.pomodoroapp',
    storeLabel: 'View on Google Play',
    caseStudyPath: '',
    highlights: ['Fullscreen focus', 'Tasks & streaks', 'Growing garden'],
    isPlaceholder: false
  },
  {
    id: 'hidetorch',
    slot: '03',
    name: 'Hide Torch',
    status: 'Live',
    platform: 'Android',
    tagline: 'Hide photos, media, and private files inside a disguised vault.',
    description:
      'Privacy utility disguised as a standard flashlight app—protecting sensitive photos, videos, and personal files inside a secure on-device vault.',
    icon: '/hidetorch-logo.webp',
    iconAlt: 'Hide Torch private media vault app icon',
    storeUrl: 'https://play.google.com/store/apps/details?id=com.movexlabs.hidetorch',
    storeLabel: 'View on Google Play',
    caseStudyPath: '',
    highlights: ['Disguised torch UI', 'Private media vault', 'On-device privacy'],
    isPlaceholder: false
  },
  {
    id: 'app-04',
    slot: '04',
    name: 'App Slot 04',
    status: 'In the lab',
    platform: 'iOS / Android',
    tagline: 'Fourth in-house MoveXLabs product — shipping soon.',
    description:
      'Reserved for our upcoming fourth consumer app release. Built with the same offline-first reliability, clean motion, and zero-bloat principles.',
    icon: '',
    iconAlt: '',
    storeUrl: '',
    storeLabel: 'Coming soon',
    caseStudyPath: '',
    highlights: ['React Native', 'In development'],
    isPlaceholder: true
  }
]
