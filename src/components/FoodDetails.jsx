import { useEffect, useState } from "react"
import styles from "./fooddetails.module.css"
import ItemList from "./ItemList"
export default function FoodDetails({foodId}){
    const [food, setFood] =useState({})
    const [isLoading, setLoading] = useState(true)
    const URL = `https://api.spoonacular.com/recipes/${foodId}/information`
    const API_KEY = "464a248d6c8e43c5b776f55fce8ec8ba"
    useEffect(()=>{
        if (!foodId) return;
       async  function fetchFood(){
           const res = await fetch(`${URL}?apiKey=${API_KEY}`)
           const data = await res.json()
           console.log(data)
           setFood(data)
           setLoading(false)
        }
        fetchFood()
    }, [foodId])
    return <div className={styles.mainContainer}>
        
        
        <div className={styles.recipeCard}><h1 className={styles.recipeName}>{food.title}</h1>
        {food.image && (
    <img className={styles.recipeImage} src={food.image} alt="" />)}
    <div className={styles.recipeDetails}>
        <span><strong>{food.readyInMinutes}Minutes</strong></span>
        <span><strong>Serves{food.servings}</strong></span>
        <span><strong>{food.vegetarian ? "vegetarian" : "Non-vegetarian"}</strong></span>
        <span><strong>{food.vegan ? "vegan":" "}</strong></span>
        </div>
        <div>
            <span><strong>{food.pricePerServing/100} Per serving</strong></span>
        </div>
        </div>
         
        <div className={styles.recipeInstructions}>
           <h2>Ingredients</h2>
           <ItemList food={food} isLoading={isLoading}/>
           <h2>Instructions</h2>
           <ol>
             {isLoading? (<p>Loading...</p>): food.analyzedInstructions?.length>0?(food.analyzedInstructions[0].steps.map((step, index)=>
                (<li key={index}>{step.step}</li>))
                ): (
                     <p>No instructions available</p>)}
           </ol>
           </div>
    </div>
}
