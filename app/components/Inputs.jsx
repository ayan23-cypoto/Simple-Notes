"use client"

import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Label } from "@/components/ui/label"

export default function Inputs({ title = "", description = "", onChange, className = "" }) {
  const handleChange = (field, value) => {
    onChange?.({ [field]: value })
  }

  return (
    <div className={`flex flex-col h-full w-full p-6 space-y-6 ${className}`}>
      <div className="space-y-2">
        <Label htmlFor="note-title" className="text-base font-medium">
          Title
        </Label>
        <Input
          id="note-title"
          placeholder="Enter note title..."
          value={title}
          onChange={(e) => handleChange("title", e.target.value)}
          className="text-lg w-full"
        />
      </div>

      <div className="flex-1 flex flex-col space-y-2">
        <Label htmlFor="note-description" className="text-base font-medium">
          Description
        </Label>
        <Textarea
          id="note-description"
          placeholder="Write your note here..."
          value={description}
          onChange={(e) => handleChange("description", e.target.value)}
          className="flex-1 resize-none w-full min-h-[60vh]"
        />
      </div>
    </div>
  )
}
