"use client"
import React,{useState,useEffect} from 'react'
import Image from 'next/image'
import { getLocationLongList } from '@/lib/location-info'
import Link from 'next/link'

 function LocationSwitcher() {
    const[showLocationList,setLocationShowList]=useState(false)
    const[locations,setLocations]=useState([])
    
    const getLocationList=async()=>{
        const locationList=await getLocationLongList()
        setLocations(locationList)

    }
    useEffect(()=>{
        getLocationList()
    },[])
  return (
                 <div className="relative">
                    <button onClick={()=>setLocationShowList(!showLocationList)} >
                      <Image
                        className="size-9"
                        src="/link.svg"
                        alt="link icon"
                        width={80}
                        height={80}
                      />
                    </button>
                  {showLocationList && <div
                      className="absolute left-0 top-12 z-[999] w-full min-w-[280px] rounded-md bg-white p-4 shadow max-md:-translate-x-1/2"
                    >
                      <ul
                        role="list"
                        className="divide-y divide-gray-100 [&>*]:py-2 [&>li]:cursor-pointer"
                      >
                        {locations?.map((info)=><li key={info?.location}>
                            <Link href={`/${info?.location}?latitude=${info?.latitude}&longitude=${info?.longitude}`}>{info?.location}</Link>
                        </li>)}
                      </ul>
                    </div>
                   }  
                   </div> 
                
                )
}

export default LocationSwitcher
