import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'FormRescuer – Auto-save & Restore Form Data',
  description: 'Browser extension that continuously saves form inputs and restores them after crashes, tab closures, or navigation accidents.'
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="e1003b42-f688-454d-8f4d-16fc40d72b15"></script>
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] min-h-screen">{children}</body>
    </html>
  )
}
