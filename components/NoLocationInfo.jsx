import React from 'react'
import Card from './Card'
import Link from 'next/link'
function NoLocationInfo({location}) {
  return (
    <Card>
      No LocationInfo found for this {location}
      <br />
      <Link href="/" className="rounded-md border p-1 border-slate-700">Go Home</Link>
      
    </Card>
  )
}

export default NoLocationInfo
