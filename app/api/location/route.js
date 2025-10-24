import { getLocations } from "./location-util";

export async function GET(request){
    const locationData=await getLocations()
    return Response.json(locationData)

}