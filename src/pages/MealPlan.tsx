import { useState } from 'react';
import { CalendarIcon, ChevronLeftIcon, ChevronRightIcon } from '@heroicons/react/24/outline';

interface Meal {
  name: string;
  description: string;
  calories: number;
  protein: number;
  carbs: number;
  fats: number;
  ingredients: string[];
  instructions: string[];
}

interface DailyMealPlan {
  breakfast: Meal;
  lunch: Meal;
  dinner: Meal;
  snacks: Meal[];
}

interface MealPlanProps {
  userProfile: any;
}

const MealPlan: React.FC<MealPlanProps> = ({ userProfile }) => {
  const [selectedDate, setSelectedDate] = useState(new Date());

  // Mock data for meal plan
  const mealPlan: DailyMealPlan = {
    breakfast: {
      name: "Vegetable Omelette with Whole Wheat Toast",
      description: "A protein-rich breakfast with fresh vegetables",
      calories: 350,
      protein: 20,
      carbs: 30,
      fats: 15,
      ingredients: [
        "2 eggs",
        "1/4 cup chopped vegetables (bell peppers, onions, tomatoes)",
        "1 slice whole wheat bread",
        "1 tsp olive oil",
        "Salt and pepper to taste"
      ],
      instructions: [
        "Heat olive oil in a pan",
        "Add chopped vegetables and sauté",
        "Beat eggs and pour over vegetables",
        "Cook until set, fold and serve with toast"
      ]
    },
    lunch: {
      name: "Quinoa Salad with Grilled Chicken",
      description: "A balanced meal with lean protein and complex carbs",
      calories: 450,
      protein: 35,
      carbs: 40,
      fats: 20,
      ingredients: [
        "1/2 cup cooked quinoa",
        "100g grilled chicken breast",
        "Mixed salad greens",
        "Cherry tomatoes",
        "Cucumber",
        "Olive oil and lemon dressing"
      ],
      instructions: [
        "Cook quinoa according to package instructions",
        "Grill chicken breast with minimal oil",
        "Combine all ingredients in a bowl",
        "Drizzle with dressing and serve"
      ]
    },
    dinner: {
      name: "Grilled Fish with Steamed Vegetables",
      description: "A light and nutritious dinner option",
      calories: 400,
      protein: 30,
      carbs: 25,
      fats: 20,
      ingredients: [
        "150g white fish fillet",
        "Assorted vegetables (broccoli, carrots, beans)",
        "Lemon juice",
        "Herbs and spices"
      ],
      instructions: [
        "Marinate fish with lemon juice and herbs",
        "Grill fish until cooked through",
        "Steam vegetables until tender",
        "Serve with a side of brown rice"
      ]
    },
    snacks: [
      {
        name: "Greek Yogurt with Berries",
        description: "A protein-rich snack with antioxidants",
        calories: 150,
        protein: 10,
        carbs: 15,
        fats: 5,
        ingredients: [
          "1/2 cup Greek yogurt",
          "1/4 cup mixed berries",
          "1 tsp honey"
        ],
        instructions: [
          "Combine yogurt and berries",
          "Drizzle with honey and serve"
        ]
      },
      {
        name: "Mixed Nuts",
        description: "A healthy source of good fats",
        calories: 200,
        protein: 6,
        carbs: 8,
        fats: 18,
        ingredients: [
          "1/4 cup mixed nuts (almonds, walnuts, cashews)"
        ],
        instructions: [
          "Measure out portion",
          "Enjoy as a snack"
        ]
      }
    ]
  };

  const formatDate = (date: Date) => {
    return date.toLocaleDateString('en-US', {
      weekday: 'long',
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  const navigateDate = (days: number) => {
    const newDate = new Date(selectedDate);
    newDate.setDate(newDate.getDate() + days);
    setSelectedDate(newDate);
  };

  return (
    <div className="space-y-6">
      {/* Date Navigation */}
      <div className="bg-white shadow rounded-lg p-6">
        <div className="flex items-center justify-between">
          <button
            onClick={() => navigateDate(-1)}
            className="p-2 rounded-full hover:bg-gray-100"
          >
            <ChevronLeftIcon className="h-5 w-5 text-gray-500" />
          </button>
          <div className="flex items-center">
            <CalendarIcon className="h-5 w-5 text-gray-500 mr-2" />
            <span className="text-lg font-medium text-gray-900">
              {formatDate(selectedDate)}
            </span>
          </div>
          <button
            onClick={() => navigateDate(1)}
            className="p-2 rounded-full hover:bg-gray-100"
          >
            <ChevronRightIcon className="h-5 w-5 text-gray-500" />
          </button>
        </div>
      </div>

      {/* Meal Plan */}
      <div className="space-y-6">
        {/* Breakfast */}
        <div className="bg-white shadow rounded-lg p-6">
          <h3 className="text-lg font-medium text-gray-900 mb-4">Breakfast</h3>
          <div className="space-y-4">
            <div>
              <h4 className="text-base font-medium text-gray-900">{mealPlan.breakfast.name}</h4>
              <p className="text-sm text-gray-500">{mealPlan.breakfast.description}</p>
            </div>
            <div className="grid grid-cols-4 gap-4">
              <div>
                <p className="text-sm text-gray-500">Calories</p>
                <p className="text-lg font-medium text-indigo-600">{mealPlan.breakfast.calories}</p>
              </div>
              <div>
                <p className="text-sm text-gray-500">Protein</p>
                <p className="text-lg font-medium text-indigo-600">{mealPlan.breakfast.protein}g</p>
              </div>
              <div>
                <p className="text-sm text-gray-500">Carbs</p>
                <p className="text-lg font-medium text-indigo-600">{mealPlan.breakfast.carbs}g</p>
              </div>
              <div>
                <p className="text-sm text-gray-500">Fats</p>
                <p className="text-lg font-medium text-indigo-600">{mealPlan.breakfast.fats}g</p>
              </div>
            </div>
            <div>
              <h5 className="text-sm font-medium text-gray-900 mb-2">Ingredients</h5>
              <ul className="list-disc list-inside text-sm text-gray-600">
                {mealPlan.breakfast.ingredients.map((ingredient, index) => (
                  <li key={index}>{ingredient}</li>
                ))}
              </ul>
            </div>
            <div>
              <h5 className="text-sm font-medium text-gray-900 mb-2">Instructions</h5>
              <ol className="list-decimal list-inside text-sm text-gray-600">
                {mealPlan.breakfast.instructions.map((instruction, index) => (
                  <li key={index}>{instruction}</li>
                ))}
              </ol>
            </div>
          </div>
        </div>

        {/* Lunch */}
        <div className="bg-white shadow rounded-lg p-6">
          <h3 className="text-lg font-medium text-gray-900 mb-4">Lunch</h3>
          <div className="space-y-4">
            <div>
              <h4 className="text-base font-medium text-gray-900">{mealPlan.lunch.name}</h4>
              <p className="text-sm text-gray-500">{mealPlan.lunch.description}</p>
            </div>
            <div className="grid grid-cols-4 gap-4">
              <div>
                <p className="text-sm text-gray-500">Calories</p>
                <p className="text-lg font-medium text-indigo-600">{mealPlan.lunch.calories}</p>
              </div>
              <div>
                <p className="text-sm text-gray-500">Protein</p>
                <p className="text-lg font-medium text-indigo-600">{mealPlan.lunch.protein}g</p>
              </div>
              <div>
                <p className="text-sm text-gray-500">Carbs</p>
                <p className="text-lg font-medium text-indigo-600">{mealPlan.lunch.carbs}g</p>
              </div>
              <div>
                <p className="text-sm text-gray-500">Fats</p>
                <p className="text-lg font-medium text-indigo-600">{mealPlan.lunch.fats}g</p>
              </div>
            </div>
            <div>
              <h5 className="text-sm font-medium text-gray-900 mb-2">Ingredients</h5>
              <ul className="list-disc list-inside text-sm text-gray-600">
                {mealPlan.lunch.ingredients.map((ingredient, index) => (
                  <li key={index}>{ingredient}</li>
                ))}
              </ul>
            </div>
            <div>
              <h5 className="text-sm font-medium text-gray-900 mb-2">Instructions</h5>
              <ol className="list-decimal list-inside text-sm text-gray-600">
                {mealPlan.lunch.instructions.map((instruction, index) => (
                  <li key={index}>{instruction}</li>
                ))}
              </ol>
            </div>
          </div>
        </div>

        {/* Dinner */}
        <div className="bg-white shadow rounded-lg p-6">
          <h3 className="text-lg font-medium text-gray-900 mb-4">Dinner</h3>
          <div className="space-y-4">
            <div>
              <h4 className="text-base font-medium text-gray-900">{mealPlan.dinner.name}</h4>
              <p className="text-sm text-gray-500">{mealPlan.dinner.description}</p>
            </div>
            <div className="grid grid-cols-4 gap-4">
              <div>
                <p className="text-sm text-gray-500">Calories</p>
                <p className="text-lg font-medium text-indigo-600">{mealPlan.dinner.calories}</p>
              </div>
              <div>
                <p className="text-sm text-gray-500">Protein</p>
                <p className="text-lg font-medium text-indigo-600">{mealPlan.dinner.protein}g</p>
              </div>
              <div>
                <p className="text-sm text-gray-500">Carbs</p>
                <p className="text-lg font-medium text-indigo-600">{mealPlan.dinner.carbs}g</p>
              </div>
              <div>
                <p className="text-sm text-gray-500">Fats</p>
                <p className="text-lg font-medium text-indigo-600">{mealPlan.dinner.fats}g</p>
              </div>
            </div>
            <div>
              <h5 className="text-sm font-medium text-gray-900 mb-2">Ingredients</h5>
              <ul className="list-disc list-inside text-sm text-gray-600">
                {mealPlan.dinner.ingredients.map((ingredient, index) => (
                  <li key={index}>{ingredient}</li>
                ))}
              </ul>
            </div>
            <div>
              <h5 className="text-sm font-medium text-gray-900 mb-2">Instructions</h5>
              <ol className="list-decimal list-inside text-sm text-gray-600">
                {mealPlan.dinner.instructions.map((instruction, index) => (
                  <li key={index}>{instruction}</li>
                ))}
              </ol>
            </div>
          </div>
        </div>

        {/* Snacks */}
        <div className="bg-white shadow rounded-lg p-6">
          <h3 className="text-lg font-medium text-gray-900 mb-4">Snacks</h3>
          <div className="space-y-6">
            {mealPlan.snacks.map((snack, index) => (
              <div key={index} className="space-y-4">
                <div>
                  <h4 className="text-base font-medium text-gray-900">{snack.name}</h4>
                  <p className="text-sm text-gray-500">{snack.description}</p>
                </div>
                <div className="grid grid-cols-4 gap-4">
                  <div>
                    <p className="text-sm text-gray-500">Calories</p>
                    <p className="text-lg font-medium text-indigo-600">{snack.calories}</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-500">Protein</p>
                    <p className="text-lg font-medium text-indigo-600">{snack.protein}g</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-500">Carbs</p>
                    <p className="text-lg font-medium text-indigo-600">{snack.carbs}g</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-500">Fats</p>
                    <p className="text-lg font-medium text-indigo-600">{snack.fats}g</p>
                  </div>
                </div>
                <div>
                  <h5 className="text-sm font-medium text-gray-900 mb-2">Ingredients</h5>
                  <ul className="list-disc list-inside text-sm text-gray-600">
                    {snack.ingredients.map((ingredient, i) => (
                      <li key={i}>{ingredient}</li>
                    ))}
                  </ul>
                </div>
                <div>
                  <h5 className="text-sm font-medium text-gray-900 mb-2">Instructions</h5>
                  <ol className="list-decimal list-inside text-sm text-gray-600">
                    {snack.instructions.map((instruction, i) => (
                      <li key={i}>{instruction}</li>
                    ))}
                  </ol>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default MealPlan; 