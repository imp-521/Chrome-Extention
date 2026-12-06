import React from 'react'
import FocusSettings from './FocusSettings'
import RemindersSettings from './RemindersSettings'

const FocusAndReminders = () => {
  return (
    <div className='flex flex-col gap-5'>
       {/* Header */}
        <h3 className="font-bold">Focus & Reminders</h3>
      <div>
        <FocusSettings />
      </div>
      <div>
        <RemindersSettings />
      </div>
    </div>
  )
}

export default FocusAndReminders