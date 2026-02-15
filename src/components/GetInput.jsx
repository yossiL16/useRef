import { useRef, useState } from 'react'

// 1.1

// export default function GetInput() {

//     const [text, setText] = useState("hello")


//     function handleInput(e) {
//         console.log(text);
        
//         setText(e.target.value)
//     }

//     function cleareInput(){
//         console.log(text);
//         setText(" ")

//     }

//   return (
//     <div>

      
//       <input type="text" onChange={handleInput} />
//       <button onClick={cleareInput}>clear</button>
//       <p>{text}</p>
//     </div>
//   )
// }

// 1.2

export default function GetInput() {

    let textRef = useRef("")
    

    function handleInput(e) {
        console.log(textRef.current);
        
        textRef.current = e.target.value
    }

    function cleareInput(){
        console.log(textRef.current.value);
        textRef.current = ""

    }

  return (
    <div>

      
      <input type="text" ref={textRef} />
      <button onClick={cleareInput}>clear</button>
      <p>{textRef.current}</p>

    </div>
  )
}


// 2



