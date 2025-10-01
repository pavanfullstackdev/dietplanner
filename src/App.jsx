import React, { useState, useEffect } from "react";
import {
  Dumbbell,
  Apple,
  ChevronRight,
  FlipHorizontal,
  X,
  Menu,
  Activity,
  Heart,
  Flame,
  Target,
} from "lucide-react";
import LOGO from "../src/assets/LOGO.png";

const API_KEY = import.meta.env.VITE_GEMINI_API_KEY;

const ExerciseCard = ({ exercise, index, isFlipped, onFlip }) => {
  return (
    <div
      className="relative h-80 cursor-pointer perspective-1000"
      onClick={onFlip}
    >
      <div
        className={`relative w-full h-full transition-transform duration-700 transform-style-3d ${
          isFlipped ? "rotate-y-180" : ""
        }`}
      >
        {/* Front Side */}
        <div className="absolute w-full h-full backface-hidden bg-gradient-to-br from-orange-500 to-red-600 rounded-2xl p-6 shadow-2xl">
          <div className="flex flex-col h-full justify-between">
            <div className="flex justify-between items-start">
              <span className="bg-white/20 backdrop-blur-sm px-4 py-2 rounded-full text-white font-bold text-sm">
                {exercise.sets || "3 Sets"}
              </span>
              <span className="flex items-center gap-2 text-white/80 text-sm">
                Click to see more details
                <FlipHorizontal size={20} />
              </span>
            </div>
            <div>
              <h3 className="text-3xl font-black text-white mb-2">
                {exercise.name}
              </h3>
              <p className="text-white/90 text-sm mb-4">
                {exercise.description}
              </p>
              <div className="flex gap-2 flex-wrap">
                {exercise.targetMuscles?.map((muscle, i) => (
                  <span
                    key={i}
                    className="bg-white/20 backdrop-blur-sm px-3 py-1 rounded-full text-white text-xs"
                  >
                    {muscle}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Back Side */}
        <div className="absolute w-full h-full backface-hidden bg-gradient-to-br from-gray-900 to-gray-800 rounded-2xl p-6 shadow-2xl rotate-y-180">
          <div className="flex flex-col h-full">
            <div className="flex justify-between items-start mb-4">
              <h4 className="text-xl font-bold text-white">How to Perform</h4>
              <FlipHorizontal className="text-white/80" size={22} />
            </div>
            <div className="flex-1 overflow-y-auto space-y-3">
              {exercise.instructions?.map((instruction, i) => (
                <div key={i} className="flex gap-3">
                  <span className="bg-orange-500 text-white w-6 h-6 rounded-full flex items-center justify-center text-sm flex-shrink-0">
                    {i + 1}
                  </span>
                  <p className="text-gray-300 text-sm">{instruction}</p>
                </div>
              ))}
            </div>
            <div className="mt-4 pt-4 border-t border-gray-700">
              <p className="text-orange-400 text-sm font-semibold">
                💪 {exercise.reps || "12-15 reps"}
              </p>
              <p className="text-gray-400 text-xs mt-1">{exercise.tips}</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

const MealCard = ({ meal, index }) => {
  const [expanded, setExpanded] = useState(false);

  return (
    <div className="bg-white rounded-2xl overflow-hidden shadow-xl hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-1">
      <div className="bg-gradient-to-r from-green-500 to-emerald-600 p-6">
        <div className="flex justify-between items-start">
          <div>
            <h3 className="text-2xl font-black text-white mb-2">{meal.name}</h3>
            <p className="text-white/90 text-sm">{meal.time}</p>
          </div>
          <div className="bg-white/20 backdrop-blur-sm px-4 py-2 rounded-full">
            <p className="text-white font-bold text-sm">{meal.calories} kcal</p>
          </div>
        </div>
      </div>
      <div className="p-6">
        <div className="space-y-3 mb-4">
          {meal.items?.slice(0, expanded ? undefined : 3).map((item, i) => (
            <div
              key={i}
              className="flex items-center gap-3 bg-gray-50 p-3 rounded-xl"
            >
              <span className="text-2xl">{item.emoji || "🍽️"}</span>
              <div className="flex-1">
                <p className="font-semibold text-gray-800">{item.food}</p>
                <p className="text-sm text-gray-600">{item.quantity}</p>
              </div>
              <span className="text-sm font-semibold text-green-600">
                {item.calories}cal
              </span>
            </div>
          ))}
        </div>
        {meal.items?.length > 3 && (
          <button
            onClick={() => setExpanded(!expanded)}
            className="w-full py-2 text-green-600 font-semibold text-sm hover:bg-green-50 rounded-lg transition-colors"
          >
            {expanded
              ? "Show Less"
              : `Show ${meal.items.length - 3} More Items`}
          </button>
        )}
        {meal.macros && (
          <div className="mt-4 pt-4 border-t border-gray-200 grid grid-cols-3 gap-4">
            <div className="text-center">
              <p className="text-xs text-gray-600">Protein</p>
              <p className="text-lg font-bold text-gray-800">
                {meal.macros.protein}g
              </p>
            </div>
            <div className="text-center">
              <p className="text-xs text-gray-600">Carbs</p>
              <p className="text-lg font-bold text-gray-800">
                {meal.macros.carbs}g
              </p>
            </div>
            <div className="text-center">
              <p className="text-xs text-gray-600">Fats</p>
              <p className="text-lg font-bold text-gray-800">
                {meal.macros.fats}g
              </p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

function App() {
  const [step, setStep] = useState(1);
  const [loading, setLoading] = useState(false);
  const [selectedModel, setSelectedModel] = useState(null);
  const [formData, setFormData] = useState({
    age: "",
    weight: "",
    height: "",
    gender: "",
    goal: "",
    activityLevel: "",
    diabetes: false,
    allergies: "",
    dietPreference: "",
    workoutLocation: "",
  });
  const [dietPlan, setDietPlan] = useState(null);
  const [workoutPlan, setWorkoutPlan] = useState(null);
  const [showMenu, setShowMenu] = useState(false);
  const [flippedIndex, setFlippedIndex] = useState(null);

  const handleFlip = (index) => {
    setFlippedIndex(flippedIndex === index ? null : index); // toggle
  };

  useEffect(() => {
    const fetchModels = async () => {
      try {
        const response = await fetch(
          `https://generativelanguage.googleapis.com/v1beta/models?key=${API_KEY}`
        );
        const data = await response.json();
        console.log("Available models:", data.models);
        const availableModels = data.models
          .filter(
            (m) =>
              m.supportedGenerationMethods.includes("generateContent") &&
              m.name.includes("gemini")
          )
          .sort((a, b) => (a.version > b.version ? -1 : 1));

        if (availableModels.length > 0) {
          const modelName = availableModels[0].name.split("/").pop();
          setSelectedModel(modelName);
          console.log("Using model:", modelName);
        }
      } catch (err) {
        console.error("Error fetching models:", err);
      }
    };
    fetchModels();
  }, []);

  const handleInputChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
  };

  const generatePrompt = () => {
    return `You are an expert nutritionist and fitness coach. Create a comprehensive personalized diet and workout plan.

User Details:
- Age: ${formData.age} years
- Weight: ${formData.weight} kg
- Height: ${formData.height} cm
- Gender: ${formData.gender}
- Fitness Goal: ${formData.goal}
- Activity Level: ${formData.activityLevel}
- Diabetes: ${formData.diabetes ? "Yes" : "No"}
- Allergies: ${formData.allergies || "None"}
- Diet Preference: ${formData.dietPreference}
- Workout Location: ${formData.workoutLocation}

Provide the response in STRICT JSON format with NO additional text, markdown, or code blocks. The response must be ONLY a valid JSON object:

{
  "dietPlan": {
    "dailyCalories": number,
    "meals": [
      {
        "name": "Breakfast",
        "time": "7:00 AM - 8:00 AM",
        "calories": number,
        "items": [
          {
            "food": "food name",
            "quantity": "amount",
            "calories": number,
            "emoji": "relevant emoji"
          }
        ],
        "macros": {
          "protein": number,
          "carbs": number,
          "fats": number
        }
      }
    ],
    "hydration": "water intake recommendation",
    "supplements": ["supplement recommendations"],
    "tips": ["diet tips"]
  },
  "workoutPlan": {
    "weeklySchedule": "description",
    "exercises": [
      {
        "name": "Exercise Name",
        "sets": "3 sets",
        "reps": "12-15 reps",
        "description": "brief description",
        "targetMuscles": ["muscle groups"],
        "instructions": ["step by step instructions"],
        "tips": "form tips"
      }
    ],
    "restDays": ["rest day recommendations"],
    "warmup": "warmup routine",
    "cooldown": "cooldown routine"
  }
}

CRITICAL: Your response must be ONLY the JSON object above. Do not include any markdown formatting, code blocks, or explanatory text before or after the JSON.`;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const response = await fetch(
        `https://generativelanguage.googleapis.com/v1beta/models/${selectedModel}:generateContent?key=${API_KEY}`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            contents: [
              {
                parts: [
                  {
                    text: generatePrompt(),
                  },
                ],
              },
            ],
          }),
        }
      );

      const data = await response.json();
      let responseText = data.candidates[0].content.parts[0].text;

      responseText = responseText
        .replace(/```json\n?/g, "")
        .replace(/```\n?/g, "")
        .trim();

      const parsedData = JSON.parse(responseText);
      setDietPlan(parsedData.dietPlan);
      setWorkoutPlan(parsedData.workoutPlan);
      setStep(3);
    } catch (error) {
      console.error("Error:", error);
      alert("Error generating plan. Please check your API key and try again.");
    } finally {
      setLoading(false);
    }
  };

  const resetForm = () => {
    setStep(1);
    setFormData({
      age: "",
      weight: "",
      height: "",
      gender: "",
      goal: "",
      activityLevel: "",
      diabetes: false,
      allergies: "",
      dietPreference: "",
      workoutLocation: "",
    });
    setDietPlan(null);
    setWorkoutPlan(null);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-purple-900 to-gray-900">
      <style jsx>{`
        .perspective-1000 {
          perspective: 1000px;
        }
        .transform-style-3d {
          transform-style: preserve-3d;
        }
        .backface-hidden {
          backface-visibility: hidden;
        }
        .rotate-y-180 {
          transform: rotateY(180deg);
        }
      `}</style>

      <header className="bg-black/30 backdrop-blur-md border-b border-white/10 sticky top-0 z-50">
        <div className="container mx-auto px-2 py-1">
          {" "}
          {/* reduced py */}
          <div className="flex items-center justify-between h-12">
            {" "}
            {/* fixed height */}
            <div className="flex items-center gap-2">
              {" "}
              <img
                src={LOGO}
                alt="PavanFullStackDev"
                className="h-10 w-auto bg-gradient-to-r from-orange-500 to-blue-600 p-1.5 rounded-lg"
              />
              {/* reduced gap */}
              <div className="bg-gradient-to-r from-orange-500 to-red-600 p-1.5 rounded-lg">
                {" "}
                {/* smaller padding */}
                {/* <img src={LOGO} alt="PavanFullStackDev" className="h-10 w-auto" /> */}
                <Dumbbell className="text-white" size={22} />{" "}
                {/* smaller icon */}
              </div>
              <div>
                <h1 className="text-lg font-bold text-white leading-tight">
                  FitGenAI
                </h1>{" "}
                {/* smaller font */}
                <p className="text-[10px] text-gray-400">
                  AI-Powered Fitness
                </p>{" "}
                {/* smaller tagline */}
              </div>
            </div>
            <button
              onClick={() => setShowMenu(!showMenu)}
              className="md:hidden text-white"
            >
              <Menu size={20} /> {/* smaller menu icon */}
            </button>
          </div>
        </div>
      </header>

      {step === 1 && (
        <div className="relative overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-r from-orange-500/20 to-red-600/20 animate-pulse"></div>
          <div className="container mx-auto px-4 py-5 relative">
            <div className="max-w-4xl mx-auto text-center">
              <h2 className="text-6xl md:text-7xl font-black text-white mb-6 leading-tight">
                Your Personal
                <span className="bg-gradient-to-r from-orange-400 to-red-600 bg-clip-text text-transparent">
                  {" "}
                  AI Fitness{" "}
                </span>
                Coach
              </h2>
              <p className="text-xl text-gray-300 mb-8 max-w-2xl mx-auto">
                Get customized diet plans and workout routines powered by
                advanced AI. Transform your body, achieve your goals.
              </p>
              <div className="flex flex-wrap gap-4 justify-center mb-12">
                <div className="bg-white/10 backdrop-blur-sm px-6 py-4 rounded-2xl border border-white/20">
                  <Activity
                    className="text-orange-400 mx-auto mb-2"
                    size={32}
                  />
                  <p className="text-white font-bold">Custom Plans</p>
                </div>
                <div className="bg-white/10 backdrop-blur-sm px-6 py-4 rounded-2xl border border-white/20">
                  <Heart className="text-red-400 mx-auto mb-2" size={32} />
                  <p className="text-white font-bold">Health Focus</p>
                </div>
                <div className="bg-white/10 backdrop-blur-sm px-6 py-4 rounded-2xl border border-white/20">
                  <Target className="text-green-400 mx-auto mb-2" size={32} />
                  <p className="text-white font-bold">Goal Tracking</p>
                </div>
              </div>
              <button
                onClick={() => setStep(2)}
                className="group bg-gradient-to-r from-orange-500 to-red-600 text-white px-12 py-5 rounded-2xl text-xl font-black hover:shadow-2xl hover:shadow-orange-500/50 transition-all duration-300 transform hover:scale-105"
              >
                Start Your Journey
                <ChevronRight
                  className="inline ml-2 group-hover:translate-x-2 transition-transform"
                  size={24}
                />
              </button>
            </div>
          </div>
        </div>
      )}

      {step === 2 && (
        <div className="container mx-auto px-4 py-12">
          <div className="max-w-3xl mx-auto">
            <div className="bg-white/10 backdrop-blur-lg rounded-3xl p-8 md:p-12 border border-white/20 shadow-2xl">
              <h2 className="text-4xl font-black text-white mb-3 text-center">
                Let's Get Started
              </h2>
              <p className="text-gray-300 text-center mb-8">
                Tell us about yourself to create your perfect plan
              </p>

              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-white font-semibold mb-2">
                      Age
                    </label>
                    <input
                      type="number"
                      name="age"
                      value={formData.age}
                      onChange={handleInputChange}
                      required
                      className="w-full px-4 py-3 rounded-xl bg-white/10 border border-white/20 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-orange-500"
                      placeholder="25"
                    />
                  </div>

                  <div>
                    <label className="block text-white font-semibold mb-2">
                      Gender
                    </label>
                    <select
                      name="gender"
                      value={formData.gender}
                      onChange={handleInputChange}
                      required
                      className="w-full px-4 py-3 rounded-xl bg-white/10 border border-white/20 text-white focus:outline-none focus:ring-2 focus:ring-orange-500"
                    >
                      <option
                        value=""
                        className="text-gray-300"
                        disabled
                        hidden
                      >
                        Select Gender
                      </option>
                      <option value="male" className="text-black">
                        Male
                      </option>
                      <option value="female" className="text-black">
                        Female
                      </option>
                      <option value="other" className="text-black">
                        Other
                      </option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-white font-semibold mb-2">
                      Weight (kg)
                    </label>
                    <input
                      type="number"
                      name="weight"
                      value={formData.weight}
                      onChange={handleInputChange}
                      required
                      className="w-full px-4 py-3 rounded-xl bg-white/10 border border-white/20 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-orange-500"
                      placeholder="70"
                    />
                  </div>

                  <div>
                    <label className="block text-white font-semibold mb-2">
                      Height (cm)
                    </label>
                    <input
                      type="number"
                      name="height"
                      value={formData.height}
                      onChange={handleInputChange}
                      required
                      className="w-full px-4 py-3 rounded-xl bg-white/10 border border-white/20 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-orange-500"
                      placeholder="175"
                    />
                  </div>

                  <div>
                    <label className="block text-white font-semibold mb-2">
                      Fitness Goal
                    </label>
                    <select
                      name="goal"
                      value={formData.goal}
                      onChange={handleInputChange}
                      required
                      className="w-full px-4 py-3 rounded-xl bg-white/10 border border-white/20 text-white focus:outline-none focus:ring-2 focus:ring-orange-500"
                    >
                      <option
                        value=""
                        className="text-gray-300"
                        disabled
                        hidden
                      >
                        Select Goal
                      </option>
                      <option value="weight_loss" className="text-black">
                        Weight Loss
                      </option>
                      <option value="muscle_gain" className="text-black">
                        Muscle Gain
                      </option>
                      <option value="maintenance" className="text-black">
                        Maintenance
                      </option>
                      <option
                        value="athletic_performance"
                        className="text-black"
                      >
                        Athletic Performance
                      </option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-white font-semibold mb-2">
                      Activity Level
                    </label>
                    <select
                      name="activityLevel"
                      value={formData.activityLevel}
                      onChange={handleInputChange}
                      required
                      className="w-full px-4 py-3 rounded-xl bg-white/10 border border-white/20 text-white focus:outline-none focus:ring-2 focus:ring-orange-500"
                    >
                      <option
                        value=""
                        className="text-gray-300"
                        disabled
                        hidden
                      >
                        Select Level
                      </option>
                      <option value="sedentary" className="text-black">
                        Sedentary
                      </option>
                      <option value="light" className="text-black">
                        Lightly Active
                      </option>
                      <option value="moderate" className="text-black">
                        Moderately Active
                      </option>
                      <option value="very" className="text-black">
                        Very Active
                      </option>
                      <option value="extra" className="text-black">
                        Extra Active
                      </option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-white font-semibold mb-2">
                      Diet Preference
                    </label>
                    <select
                      name="dietPreference"
                      value={formData.dietPreference}
                      onChange={handleInputChange}
                      required
                      className="w-full px-4 py-3 rounded-xl bg-white/10 border border-white/20 text-white focus:outline-none focus:ring-2 focus:ring-orange-500"
                    >
                      <option
                        value=""
                        className="text-gray-300"
                        disabled
                        hidden
                      >
                        Select Diet
                      </option>
                      <option value="vegetarian" className="text-black">
                        Vegetarian
                      </option>
                      <option value="vegan" className="text-black">
                        Vegan
                      </option>
                      <option value="non-vegetarian" className="text-black">
                        Non-Vegetarian
                      </option>
                      <option value="eggetarian" className="text-black">
                        Eggetarian
                      </option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-white font-semibold mb-2">
                      Workout Location
                    </label>
                    <select
                      name="workoutLocation"
                      value={formData.workoutLocation}
                      onChange={handleInputChange}
                      required
                      className="w-full px-4 py-3 rounded-xl bg-white/10 border border-white/20 text-white focus:outline-none focus:ring-2 focus:ring-orange-500"
                    >
                      {/* placeholder option */}
                      <option
                        value=""
                        className="text-gray-300"
                        disabled
                        hidden
                      >
                        Select Location
                      </option>

                      {/* actual options with black text */}
                      <option value="gym" className="text-black">
                        Gym
                      </option>
                      <option value="home" className="text-black">
                        Home
                      </option>
                      <option value="both" className="text-black">
                        Both
                      </option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-white font-semibold mb-2">
                    Allergies (Optional)
                  </label>
                  <input
                    type="text"
                    name="allergies"
                    value={formData.allergies}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3 rounded-xl bg-white/10 border border-white/20 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-orange-500"
                    placeholder="e.g., Peanuts, Dairy"
                  />
                </div>

                <div className="flex items-center gap-3 bg-white/5 p-4 rounded-xl border border-white/10">
                  <input
                    type="checkbox"
                    name="diabetes"
                    checked={formData.diabetes}
                    onChange={handleInputChange}
                    className="w-5 h-5 rounded bg-white/10 border-white/20 text-orange-500 focus:ring-orange-500"
                  />
                  <label className="text-white font-semibold">
                    I have diabetes
                  </label>
                </div>

                <div className="flex gap-4 pt-4">
                  <button
                    type="button"
                    onClick={() => setStep(1)}
                    className="flex-1 px-6 py-4 rounded-xl bg-white/10 text-white font-bold hover:bg-white/20 transition-all"
                  >
                    Back
                  </button>
                  <button
                    type="submit"
                    disabled={loading}
                    className="flex-1 px-6 py-4 rounded-xl bg-gradient-to-r from-orange-500 to-red-600 text-white font-bold hover:shadow-xl hover:shadow-orange-500/50 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    {loading ? (
                      <span className="flex items-center justify-center gap-2">
                        <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                        Generating Plan...
                      </span>
                    ) : (
                      "Generate My Plan"
                    )}
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      )}

      {step === 3 && dietPlan && workoutPlan && (
        <div className="container mx-auto px-4 py-12">
          <div className="max-w-7xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-5xl font-black text-white mb-4">
                Your Personalized Plan
              </h2>
              <p className="text-gray-300 text-lg">
                Ready to transform? Let's make it happen!
              </p>
              <button
                onClick={resetForm}
                className="mt-6 px-6 py-3 bg-white/10 backdrop-blur-sm text-white rounded-xl font-semibold hover:bg-white/20 transition-all border border-white/20"
              >
                Create New Plan
              </button>
            </div>

            <div className="mb-16">
              <div className="flex items-center gap-4 mb-8">
                <div className="bg-gradient-to-r from-green-500 to-emerald-600 p-4 rounded-2xl">
                  <Apple className="text-white" size={32} />
                </div>
                <div>
                  <h3 className="text-4xl font-black text-white">Diet Plan</h3>
                  <p className="text-gray-300">
                    Daily Target:{" "}
                    <span className="text-green-400 font-bold">
                      {dietPlan.dailyCalories} calories
                    </span>
                  </p>
                </div>
              </div>

              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
                {dietPlan.meals?.map((meal, index) => (
                  <MealCard key={index} meal={meal} index={index} />
                ))}
              </div>

              <div className="grid md:grid-cols-2 gap-6">
                <div className="bg-white/10 backdrop-blur-lg rounded-2xl p-6 border border-white/20">
                  <h4 className="text-xl font-bold text-white mb-4 flex items-center gap-2">
                    💧 Hydration
                  </h4>
                  <p className="text-gray-300">{dietPlan.hydration}</p>
                </div>
                <div className="bg-white/10 backdrop-blur-lg rounded-2xl p-6 border border-white/20">
                  <h4 className="text-xl font-bold text-white mb-4 flex items-center gap-2">
                    💊 Supplements
                  </h4>
                  <ul className="space-y-2">
                    {dietPlan.supplements?.map((supplement, i) => (
                      <li
                        key={i}
                        className="text-gray-300 flex items-center gap-2"
                      >
                        <span className="text-green-400">✓</span> {supplement}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>

            <div>
              <div className="flex items-center gap-4 mb-8">
                <div className="bg-gradient-to-r from-orange-500 to-red-600 p-4 rounded-2xl">
                  <Dumbbell className="text-white" size={32} />
                </div>
                <div>
                  <h3 className="text-4xl font-black text-white">
                    Workout Plan
                  </h3>
                  <p className="text-gray-300">{workoutPlan.weeklySchedule}</p>
                </div>
              </div>

              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
                {workoutPlan.exercises?.map((exercise, index) => (
                  <ExerciseCard
                    key={index}
                    exercise={exercise}
                    index={index}
                    isFlipped={flippedIndex === index}
                    onFlip={() => handleFlip(index)}
                  />
                ))}
              </div>

              <div className="grid md:grid-cols-3 gap-6">
                <div className="bg-white/10 backdrop-blur-lg rounded-2xl p-6 border border-white/20">
                  <h4 className="text-xl font-bold text-white mb-4 flex items-center gap-2">
                    🔥 Warmup
                  </h4>
                  <p className="text-gray-300">{workoutPlan.warmup}</p>
                </div>
                <div className="bg-white/10 backdrop-blur-lg rounded-2xl p-6 border border-white/20">
                  <h4 className="text-xl font-bold text-white mb-4 flex items-center gap-2">
                    😌 Cooldown
                  </h4>
                  <p className="text-gray-300">{workoutPlan.cooldown}</p>
                </div>
                <div className="bg-white/10 backdrop-blur-lg rounded-2xl p-6 border border-white/20">
                  <h4 className="text-xl font-bold text-white mb-4 flex items-center gap-2">
                    🛌 Rest Days
                  </h4>
                  <ul className="space-y-2">
                    {workoutPlan.restDays?.map((day, i) => (
                      <li key={i} className="text-gray-300 text-sm">
                        {day}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default App;
