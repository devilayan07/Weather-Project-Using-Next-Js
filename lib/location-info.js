export const geoLocationData=async(lat,lon)=>{
    try {
        const response=await fetch(`https://api.bigdatacloud.net/data/reverse-geocode-client?latitude=${lat}&longitude=${lon}`)
        const data=await response.json()
        return data
    } catch (error) {
        console.error(error.message)
    }
}

export const getLocationLongList=async()=>{
    try {
        const response=await fetch(`http://localhost:3000/api/location`)
        const data=await response.json()
        return data
        
    } catch (error) {
        console.log(error.message)
        
    }
}



export const getLocationLatLong=async(locationName)=>{
    try {
        const response=await fetch(`http://localhost:3000/api/location/${locationName}`)
        const data=await response.json()
        return data
        
    } catch (error) {
        console.log(error.message)
        
    }
}

export const getResolvedLatLong=async(location,lat,lon)=>{
    console.log(location,lat,lon)
    if(lat & lon){
        return {lat,lon}
    }
   
    const locaionLatLong=await getLocationLatLong(location)
    console.log(locaionLatLong,"locationlatlong")
    
    if(locaionLatLong.latitude && locaionLatLong.longitude){
        const lat=locaionLatLong.latitude;
        const lon=locaionLatLong.longitude

        return {lat,lon}
    }

}