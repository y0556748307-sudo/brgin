export const InsertName = ({ setName }) => {
    
    return <>
        <label htmlFor="">הכנס שם:</label>
        <input placeholder="הכנס שם" onBlur={(e)=>setName(e.target.value)}></input>


    </>
}