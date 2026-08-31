export const Select=({arr,set,country})=>{
    return<>
    <select onChange={(e)=>set(e.target.value)}>
<option selected disabled>{!country?<p>בחר ארץ</p>:<p>בחר עיר</p>}</option>
{arr.map((c,i)=><option key={i}>{c}</option>)}
    </select>

    </>
}