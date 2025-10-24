import React from 'react'
import WeatherComponent from '@/components/WeatherComponent'
import NoLocationInfo from '@/components/NoLocationInfo'
import { getResolvedLatLong } from "@/lib/location-info"


async function WeatherPage({params,searchParams}) {
  const {location}=params
  const {longitude,latitude}=searchParams
    const resolved=await getResolvedLatLong(location,latitude,longitude)

       if(resolved?.lat && resolved?.lon){
    return    <WeatherComponent lat={resolved.lat} lon={resolved.lon} />


   }else{
     return  <NoLocationInfo location={location}/>
   }

}

export default WeatherPage
