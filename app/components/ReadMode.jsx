"use client"

import React from "react"
import ReactMarkdown from "react-markdown"
import { cn } from "@/lib/utils"

// ShadCN typography container
export default function ReadMode({ content = "" }) {
  return (
    <div className="prose prose-neutral dark:prose-invert max-w-none p-4 rounded-xl">
      <ReactMarkdown
        components={{
          h1: ({node, ...props}) => <h1 className="text-3xl font-bold mt-4 mb-2" {...props} />,
          h2: ({node, ...props}) => <h2 className="text-2xl font-semibold mt-3 mb-2" {...props} />,
          h3: ({node, ...props}) => <h3 className="text-xl font-semibold mt-2 mb-1" {...props} />,
          blockquote: ({node, ...props}) => (
            <blockquote className="border-l-4 border-gray-400 pl-4 italic text-gray-600" {...props} />
          ),
          code: ({inline, className, children, ...props}) =>
            inline ? (
              <code className="bg-gray-200 dark:bg-gray-800 px-1 rounded" {...props}>
                {children}
              </code>
            ) : (
              <pre className="bg-gray-900 text-gray-100 p-3 rounded-xl overflow-x-auto">
                <code {...props}>{children}</code>
              </pre>
            )
        }}
      >
        {content}
      </ReactMarkdown>
    </div>
  )
}
