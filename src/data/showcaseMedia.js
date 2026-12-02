// Drop your own app videos (.mp4 / .webm) or screenshots (.png / .jpg / .webp)
// inside `public/media/` and set `src` below to display them inside the mobile widgets.
// Expected paths:
//   /media/app-1.mp4
//   /media/app-2.mp4
//   /media/app-3.mp4
//   /media/soquit-demo.mp4

export const heroMobileWidgets = [
  {
    id: 'widget-1',
    slot: '01',
    title: 'Onboarding & Flow',
    subtitle: 'First-launch UX · Weekly build',
    type: 'video', // 'video' | 'image'
    src: '',
    poster: '',
    duration: '0:18'
  },
  {
    id: 'widget-2',
    slot: '02',
    title: 'Core Product Screen',
    subtitle: 'Native gestures · TestFlight',
    type: 'video',
    src: '',
    poster: '',
    duration: '0:24'
  },
  {
    id: 'widget-3',
    slot: '03',
    title: '60fps Micro-interactions',
    subtitle: 'Haptics & transitions',
    type: 'video',
    src: '',
    poster: '',
    duration: '0:15'
  }
]

export const soquitMediaSlot = {
  id: 'soquit-preview',
  slot: 'SoQuit',
  title: 'SoQuit · Live Android Build',
  subtitle: 'Offline-first habit tracking',
  type: 'video',
  src: '',
  poster: '',
  duration: '0:22'
}
