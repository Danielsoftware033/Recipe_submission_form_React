import React, { useState} from 'react'
import './RecipeSubmissionForm.css';

const RecipeSubmissionForm = () => {

  const [formData, setFormData] = useState({
    title: "",
    description: "",
    servings: "",
    difficulty: "",
    category: "",
    cuisine: "",
    image: "",
    ingredients: [
      { name: "", quantity: "", unit: "" } 
    ]
  });

  const [errors, setErrors] = useState({});

  const [submittedRecipe, setSubmittedRecipe] = useState(null);

  
  const validate = () => {
  const newErrors = {};

  if (!formData.title.trim()) 
    newErrors.title = "Title is required";
  else if (formData.title.length < 3 || formData.title.length > 50)
    newErrors.title = "Title must be 3-50 characters";

  if (!formData.description.trim()) newErrors.description = "Description is required";
  else if (formData.description.length < 10 || formData.description.length > 500)
    newErrors.description = "Description must be 10-500 characters";

  if (!formData.servings || formData.servings < 1 || formData.servings > 20)
    newErrors.servings = "Servings must be 1-20";

  if (!formData.difficulty) newErrors.difficulty = "Select difficulty";
  if (!formData.category) newErrors.category = "Select category";
  if (!formData.cuisine) newErrors.cuisine = "Select cuisine";

  // return true if no errors
  setErrors(newErrors);
  return Object.keys(newErrors).length === 0;
};

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };


  const handleIngredientChange = (idx, e) => {
    const { name, value } = e.target;
    const newIngredients = [...formData.ingredients];
    newIngredients[idx][name] = value;
    setFormData(prev => ({ ...prev, ingredients: newIngredients }));
  };

  const addIngredient = () => {
    setFormData(prev => ({ ...prev, ingredients: [...prev.ingredients, { name: "", quantity: "", unit: "" }]
    }));
  };
  

  const removeIngredient = (idx) => {
    const newIngredients = formData.ingredients.filter((_, index) => index !== idx);
    setFormData(prev => ({ ...prev, ingredients: newIngredients }));
  };


  const handleSubmit = (e) => {
    e.preventDefault();
    if (validate()) {
      setSubmittedRecipe(formData); // Show summary card
      // Reset form
      setFormData({
        title: "",
        description: "",
        servings: "",
        difficulty: "",
        category: "",
        cuisine: "",
        image: "",
        ingredients: [{ name: "", quantity: "", unit: "" }]
      });
    }
  };

  return (
    <div className="recipe-form-container">
      <form onSubmit={handleSubmit}>
        {/* Title */}
        <label>Recipe Title:</label>
        <input
          type="text"
          name="title"
          value={formData.title}
          onChange={handleChange}
        />
        {errors.title && <p className="error">{errors.title}</p>}

        {/* Description */}
        <label>Description:</label>
        <textarea
          name="description"
          value={formData.description}
          onChange={handleChange}
        />
        {errors.description && <p className="error">{errors.description}</p>}

        {/* Servings */}
        <label>Servings:</label>
        <input
          type="number"
          name="servings"
          value={formData.servings}
          onChange={handleChange}
        />
        {errors.servings && <p className="error">{errors.servings}</p>}

        {/* Difficulty */}
        <label>Difficulty:</label>
        <select
          name="difficulty"
          value={formData.difficulty}
          onChange={handleChange}
        >
          <option value="">--Select--</option>
          <option value="Easy">Easy</option>
          <option value="Medium">Medium</option>
          <option value="Hard">Hard</option>
        </select>
        {errors.difficulty && <p className="error">{errors.difficulty}</p>}

        {/* Category */}
        <label>Category:</label>
        <select
          name="category"
          value={formData.category}
          onChange={handleChange}
        >
          <option value="">--Select--</option>
          <option value="Appetizer">Appetizer</option>
          <option value="Main Course">Main Course</option>
          <option value="Dessert">Dessert</option>
          <option value="Side Dish">Side Dish</option>
          <option value="Beverage">Beverage</option>
        </select>
        {errors.category && <p className="error">{errors.category}</p>}

        {/* Cuisine */}
        <label>Cuisine:</label>
        <select
          name="cuisine"
          value={formData.cuisine}
          onChange={handleChange}
        >
          <option value="">--Select--</option>
          <option value="American">American</option>
          <option value="Italian">Italian</option>
          <option value="Mexican">Mexican</option>
          <option value="Asian">Asian</option>
          <option value="Mediterranean">Mediterranean</option>
          <option value="Other">Other</option>
        </select>
        {errors.cuisine && <p className="error">{errors.cuisine}</p>}

        {/* Image URL */}
        <label>Recipe Image URL:</label>
        <input
          type="text"
          name="image"
          value={formData.image}
          onChange={handleChange}
        />
        {errors.image && <p className="error">{errors.image}</p>}

        {/* Ingredients Section */}
        <label>Ingredients:</label>
        {formData.ingredients.map((ingredient, idx) => (
          <div key={idx} className="ingredient-row">
            <input
              type="text"
              name="name"
              placeholder="Ingredient Name"
              value={ingredient.name}
              onChange={(e) => handleIngredientChange(idx, e)}
            />
            <input
              type="number"
              name="quantity"
              placeholder="Quantity"
              value={ingredient.quantity}
              onChange={(e) => handleIngredientChange(idx, e)}
            />
            <input
              type="text"
              name="unit"
              placeholder="Unit (cups, grams, etc.)"
              value={ingredient.unit}
              onChange={(e) => handleIngredientChange(idx, e)}
            />
            <button type="button" onClick={() => removeIngredient(idx)}>Remove</button>
          </div>
        ))}
        <button type="button" onClick={addIngredient}>Add Ingredient</button>

        {/* Submit Button */}
        <button type="submit">Submit Recipe</button>
      </form>

      {/* Recipe Summary Card */}
      {submittedRecipe && (
        <div className="recipe-summary">
          <h2>{submittedRecipe.title}</h2>
          <p>{submittedRecipe.description}</p>
          <p>Servings: {submittedRecipe.servings}</p>
          <p>Difficulty: {submittedRecipe.difficulty}</p>
          <p>Category: {submittedRecipe.category}</p>
          <p>Cuisine: {submittedRecipe.cuisine}</p>
          {submittedRecipe.image && <img src={submittedRecipe.image} alt={submittedRecipe.title} />}
          <h3>Ingredients:</h3>
          <ul>
            {submittedRecipe.ingredients.map((ingredient, idx) => (
              <li key={idx}>{ingredient.quantity} {ingredient.unit} {ingredient.name}</li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );

  
}

export default RecipeSubmissionForm;