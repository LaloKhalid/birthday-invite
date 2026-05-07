import { useState } from 'react'
import { AnimatePresence } from 'framer-motion'
import WelcomeScreen from './components/screens/WelcomeScreen'
import MiniGame from './components/screens/MiniGame'
import RevealScreen from './components/screens/RevealScreen'
import InviteScreen from './components/screens/InviteScreen'
import MagicalCursor from './components/ui/MagicalCursor'
import MusicToggle from './components/MusicToggle'

// Screens: welcome → game → reveal → invite
const SCREENS = { WELCOME: 'welcome', GAME: 'game', REVEAL: 'reveal', INVITE: 'invite' }

export default function App() {
  const [screen, setScreen] = useState(SCREENS.WELCOME)

  // Read guest name from ?guest=Name in URL
  const guestName = new URLSearchParams(window.location.search).get('guest') || 'Special Guest'

  return (
    <div className="relative min-h-screen overflow-x-hidden bg-magical font-body">
      <MagicalCursor />
      <MusicToggle />

      <AnimatePresence mode="wait">
        {screen === SCREENS.WELCOME && (
          <WelcomeScreen key="welcome" guestName={guestName} onStart={() => setScreen(SCREENS.GAME)} />
        )}
        {screen === SCREENS.GAME && (
          <MiniGame key="game" onComplete={() => setScreen(SCREENS.REVEAL)} />
        )}
        {screen === SCREENS.REVEAL && (
          <RevealScreen key="reveal" onDone={() => setScreen(SCREENS.INVITE)} />
        )}
        {screen === SCREENS.INVITE && (
          <InviteScreen key="invite" guestName={guestName} />
        )}
      </AnimatePresence>
    </div>
  )
}
