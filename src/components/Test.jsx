import {  useState } from 'react'

export default function Test() {

    const [fullName, setFullName] = useState({
        fName: "",
        lName: ""
    })

    function handleChange(e){

        const { value, name } = e.target

        setFullName(preValue => {
            if (name === 'fName') {
                return {
                    fName: value,
                    lName: preValue.lName
                }
           
            } else if (name === 'lName') {
                return {
                    fName: preValue.fName,
                    lName: value
                }
            }
        })
    }

  return (
    <div>
      <h1>hello {fullName.fName} {fullName.lName}</h1>
      <form>

        <input
        name='fName'
        onChange={handleChange}
        placeholder='First name'
        value={fullName.fName}
         />
        <br /><br />
        <input
        name='lName'
        onChange={handleChange}
        placeholder='Last name'
        value={fullName.lName}
         />
         <br />
         <br />

         <button>Submit</button>

      </form>
    </div>
  )
}
