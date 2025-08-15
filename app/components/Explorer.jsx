"use client"

import { useState, useEffect } from "react"
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarHeader,
} from "@/components/ui/sidebar"
import { Button } from "@/components/ui/button"
import { Plus, FileText } from "lucide-react"
import { fugazOne } from "./Fonts"
import { useAuth } from "../context/AuthContext"
import { db } from "@/firebase"
import { collection, addDoc, onSnapshot, query, orderBy } from "firebase/firestore"

export function Explorer({ onSelectFile }) {
  const { currentUser } = useAuth()
  const [files, setFiles] = useState([])

  // Fetch notes from Firestore
  useEffect(() => {
    if (!currentUser) return

    const q = query(
      collection(db, "users", currentUser.uid, "notes"),
      orderBy("updatedAt", "desc")
    )

    const unsubscribe = onSnapshot(q, (snapshot) => {
      const notes = snapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data(),
      }))
      setFiles(notes)
    })

    return () => unsubscribe()
  }, [currentUser])

  const createNewFile = async () => {
    if (!currentUser) return

    const newNote = {
      title: `Untitled Note ${files.length + 1}`,
      description: "",
      updatedAt: new Date().toISOString(),
    }

    const docRef = await addDoc(
      collection(db, "users", currentUser.uid, "notes"),
      newNote
    )

    onSelectFile?.({ id: docRef.id, ...newNote })
  }

  return (
    <Sidebar className="w-48 border-r">
      <SidebarHeader className="p-2 flex items-center justify-between">
        <h2 className={`font-semibold text-lg ${fugazOne.className}`}>Explorer</h2>
        <Button size="icon" variant="ghost" onClick={createNewFile}>
          <Plus className="w-4 h-4" />
        </Button>
      </SidebarHeader>

      <SidebarContent>
        <SidebarGroup className="p-2 space-y-1">
          {files.map(file => (
            <Button
              key={file.id}
              variant="ghost"
              className="w-full justify-start gap-2"
              onClick={() => onSelectFile?.(file)}
            >
              <FileText className="w-4 h-4" />
              {file.title}
            </Button>
          ))}
        </SidebarGroup>
      </SidebarContent>

      <SidebarFooter className="p-2 text-sm text-muted-foreground">
        {files.length} files
      </SidebarFooter>
    </Sidebar>
  )
}
