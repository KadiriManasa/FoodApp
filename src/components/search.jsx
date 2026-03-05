import { useEffect,useState } from "react"
const URL = " https://api.spoonacular.com/recipes/complexSearch"
const API_KEY = "464a248d6c8e43c5b776f55fce8ec8ba"
import styles from "./search.module.css"

export default function Search({foodData,setFoodData}){
    const [query, setQuery] = useState("pizza")

    useEffect(()=>{
       async function fetchFood(){
           const res = await fetch(`${URL}?query=${query}&apiKey=${API_KEY}`)

           const data =await  res.json() 
           console.log(data.results)
           setFoodData(data.results)
       }
       fetchFood()
    },[query])
    return <div className={styles.searchContainer}>
        <input  className={styles.input} value= {query} onChange={(e)=>setQuery(e.target.value)} type="text" />
    </div>
}