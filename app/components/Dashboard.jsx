'use client'
import React, { useState } from 'react'
import Login from './Login'
import Loading from './Loading'
import { useAuth } from '../context/AuthContext'
import { Explorer } from './Explorer'
import { SidebarProvider, SidebarTrigger } from '@/components/ui/sidebar'
import Inputs from './Inputs'
import ReadMode from './ReadMode'   // ⬅️ create this file to render markdown
import { shareTech } from './Fonts'
import Button from './Button'

export default function Dashboard() {
  const { currentUser, loading, saveNote } = useAuth()
  const [currentNote, setCurrentNote] = useState(null)
  const [readMode, setReadMode] = useState(false) // ⬅️ toggle state

  if (loading) return <Loading />
  if (!currentUser) return <Login />

  const handleSave = async () => {
    if (!currentNote) return
    try {
      await saveNote(currentNote)
      alert('Note saved successfully!')
    } catch (err) {
      alert('Error saving note: ' + err.message)
    }
  }

  return (
    <SidebarProvider>
      <div className="w-full sm:w-[600px] md:w-[800px] lg:w-[1000px] xl:w-[1200px] md:mx-auto">
        {/* Left Sidebar */}
        <Explorer onSelectFile={(file) => setCurrentNote(file)} />

        {/* Main Content Area */}
        <div className="flex flex-col flex-1">
          {/* Header */}
          <div className="border-b p-4 flex items-center w-full justify-between">
            <div className="flex items-center">
              <SidebarTrigger />
              <h1 className={`ml-2 font-semibold ${shareTech.className}`}>
                My Notepad
              </h1>
            </div>
            <div className="flex gap-2">
              <Button text="Save Content" dark clickHandler={handleSave} />
              <Button 
                text={readMode ? "Edit Mode" : "Read Mode"} 
                clickHandler={() => setReadMode(!readMode)} 
              />
            </div>
          </div>

          {/* Editor Area */}
          <main className="flex-1 overflow-auto p-6">
            {currentNote ? (
              <div className="flex flex-col h-full w-full">
                {readMode ? (
                  <ReadMode content={currentNote.description} />
                ) : (
                  <Inputs
                    title={currentNote.title}
                    description={currentNote.description}
                    onChange={(updated) =>
                      setCurrentNote((prev) => ({ ...prev, ...updated }))
                    }
                    className="flex-1 w-full"
                  />
                )}
              </div>
            ) : (
              <p className="text-muted-foreground italic">
                Select a note from the Explorer to start editing.
              </p>
            )}
          </main>
        </div>
      </div>
    </SidebarProvider>
  )
}
