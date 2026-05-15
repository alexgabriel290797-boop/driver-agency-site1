import './globals.css'

export const metadata = {
  title: 'UK Driver Recruitment',
  description: 'Professional HGV & Delivery Driver Recruitment in the UK',
}

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}
