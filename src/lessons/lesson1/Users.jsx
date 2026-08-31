export const Users = () => {
    const arr = [
        { name: "yehudit", eMail: "y0556748307@gmail.com", pasword: "10203040", phon: "0556748307" },
        { name: "riki", eMail: "r0556748307@gmail.com", pasword: "25", phon: "" },
        { name: "esty", eMail: "e0556748307@gmail.com", pasword: "2365", phon: "0556754484" },
        { name: "chaya", eMail: "c0556748307@gmail.com", pasword: "986201", phon: "" },
        { name: "sary", eMail: "s0556748307@gmail.com", pasword: "326985", phon: "0527176558" },
        { name: "dasy", eMail: "d0556748307@gmail.com", pasword: "211", phon: "3265998" }
    ]
    return <>
        {arr.map((user, index) => <div key={index}><h1>the name is: {user.name}</h1>
            <p>the mail is: {user.eMail}</p>
            {user.pasword.length < 5 ? <p>סיסמה קצרה מידי❌</p> : <p>סיסמה תקינה ✔️</p>}
            {user.phon.length >= 9 && user.phon.length <= 10 && <p>phon: {user.phon}  <p>  טלפון תקין📱</p></p>}
            <p>~~~~~~~~~~~~~~~~~~~~~~~~</p></div>)}
        {/* //     )} */}
    </>
}