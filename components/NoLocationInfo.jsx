import React from 'react'
import Card from './Card'

function NoLocationInfo({location}) {
  return (
    <Card>
      No LocationInfo found for this {location}
    </Card>
  )
}

export default NoLocationInfo
