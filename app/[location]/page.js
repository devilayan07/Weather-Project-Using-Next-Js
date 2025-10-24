import LocationInfo from '@/components/LocationInfo'
import React from 'react'
import NoLocationInfo from '@/components/NoLocationInfo'
import { getResolvedLatLong } from "@/lib/location-info"


async function page({params,searchParams}) {
  const {location}=params
  const {latitude,longitude}=searchParams
    const resolved=await getResolvedLatLong(location,latitude,longitude)
  
    if(resolved?.lat && resolved?.lon){
       return (
    <LocationInfo lat={resolved.lat} lon={resolved.lon}/>
  )

    }else{
      <NoLocationInfo/>
    }
}

export default page
