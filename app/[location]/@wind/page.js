import React from 'react'
import WindComponent from "@/components/WindComponent"
import NoLocationInfo from '@/components/NoLocationInfo'
import { getResolvedLatLong } from "@/lib/location-info"

async function WindPage({params,searchParams}) {
  const {location}=params
  const {latitude,longitude}=searchParams
  const resolved=await getResolvedLatLong(location,latitude,longitude)
  
      if(resolved?.lat && resolved?.lon){
          return <WindComponent lat={latitude} lon={longitude}/>
  

      }else{
        return <NoLocationInfo location={location}/>
      }
}

export default WindPage
