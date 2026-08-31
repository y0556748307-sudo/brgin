import './Album.css'
export const Album = () => {
    const arr = [
        { name: 'קוקיס', picture: 'קוקיס.JPG', color: 'red' },
        { name: 'אריה וחדוי', picture: 'אריה.JPG', color: 'orange' },
        { name: 'ישראל ודינה', picture: 'ישראל.JPG', color: 'yellow' },
        { name: 'זאבי ויהודית', picture: 'זאבי.JPG', color: 'green' },
        { name: 'משפחת גולדבלט', picture: 'גולדבלט.JPG', color: 'pink' },
        { name: 'יהודית!!', picture: 'יהודית.JPG', color: 'blue' },
    ]
    return <>
    <div className="album">
        {arr.map((x,i)=><Page key={i} imgInfo={x}></Page>)}
    </div>
    </>
}
export const Page = ({ imgInfo }) => {
    return <>
        <div className="page" style={{borderColor:imgInfo.color}}>
            <img className="img" src={`./images/${imgInfo.picture}`} alt="" />
            <p className="p" style={{color:imgInfo.color}}>{imgInfo.name}</p>
        </div>
    </>
}