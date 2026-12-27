import React from 'react'
import FocusSettings from './FocusSettings'
import RemindersSettings from './RemindersSettings'
import { PomodoroSettings, ToneType } from '../settings.types'

type FocusAndRemindersProps = {
  audioEnabled: boolean
  selectedTones: Record<ToneType, File | null>;
  setAudioEnabled: React.Dispatch<React.SetStateAction<boolean>>;
  setSelectedTones: React.Dispatch<React.SetStateAction<Record<ToneType, File | null>>>
  pomodoroSettings: PomodoroSettings
  setPomodoroSettings: React.Dispatch<React.SetStateAction<PomodoroSettings>>;
}

const FocusAndReminders = ({ audioEnabled, selectedTones, setAudioEnabled, setSelectedTones, pomodoroSettings, setPomodoroSettings }: FocusAndRemindersProps) => {
  return (
    <div className='flex flex-col gap-5'>
      {/* Header */}
      <h3 className="font-bold">Focus & Reminders</h3>
      <div>
        <FocusSettings
          audioEnabled={audioEnabled}
          setAudioEnabled={setAudioEnabled}
          selectedTones={selectedTones}
          setSelectedTones={setSelectedTones}
          pomodoroSettings={pomodoroSettings}
          setPomodoroSettings={setPomodoroSettings}
        />
      </div>
      <div>
        <RemindersSettings />
      </div>
    </div>
  )
}

export default FocusAndReminders