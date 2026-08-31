
import { useState } from "react"
import { InsertName } from "./InsertName"
import { Select } from "./Select"
import { Details } from "./Details"

export const MainSelect = () => {
    const [name, setName] = useState("אנונימי")
    const world = {
        ישראל: ['ירושלים', 'בני ברק', 'תל אביב', 'טבריה', 'מירון'],
        צרפת: ['פריז', 'ניס', 'בורדו', 'שטרבורג', 'ורסאי'],
        רוסיה: ['מוסקבה', 'אודסה', 'לנינגרד']
    }
    const counties = Object.keys(world)
    const [country, setCountey] = useState()
    const [city, setCity] = useState()
    const cities = world[country]



    return <>
        {name === "אנונימי" && <InsertName setName={setName}></InsertName>}
        {name !== "אנונימי" && !country && <Select arr={counties} set={setCountey} country={country}></Select>}
        {name !== "אנונימי" && country && <Select arr={cities} set={setCity} country={country}></Select>}
        {name !== "אנונימי" && country && city&&<Details name={name} country={country} city={city}></Details>}
    </>
}