/**
 * Weather Predictor Script
 * Handles form interactions, slider updates, toggle buttons, and prediction display
 */

// ================================
// DOM Element References
// ================================

const themeToggle = document.getElementById("theme-toggle")

// Sliders and their value displays
const humidity9amSlider = document.getElementById("humidity-9am")
const humidity3pmSlider = document.getElementById("humidity-3pm")
const humidity9amValue = document.getElementById("humidity-9am-value")
const humidity3pmValue = document.getElementById("humidity-3pm-value")

// Toggle buttons for "Rain Today"
const rainNoBtn = document.getElementById("rain-no")
const rainYesBtn = document.getElementById("rain-yes")
const rainTodayInput = document.getElementById("rain-today")

// Form and result elements
const predictionForm = document.getElementById("prediction-form")
const resultSection = document.getElementById("result")
const resultIcon = document.getElementById("result-icon")
const resultTitle = document.getElementById("result-title")
const resultText = document.getElementById("result-text")

// ================================
// Slider Event Handlers
// ================================

/**
 * Updates the displayed value when a slider changes
 * @param {HTMLInputElement} slider - The slider element
 * @param {HTMLSpanElement} valueDisplay - The span to show the value
 */
function updateSliderValue(slider, valueDisplay) {
  valueDisplay.textContent = `${slider.value}%`
}

// Attach event listeners to humidity sliders
humidity9amSlider.addEventListener("input", () => {
  updateSliderValue(humidity9amSlider, humidity9amValue)
})

humidity3pmSlider.addEventListener("input", () => {
  updateSliderValue(humidity3pmSlider, humidity3pmValue)
})

// ================================
// Toggle Button Event Handlers
// ================================

/**
 * Handles the toggle button clicks for "Rain Today"
 * @param {Event} event - The click event
 */
function handleToggle(event) {
  const clickedBtn = event.target
  const value = clickedBtn.dataset.value

  // Update hidden input value
  rainTodayInput.value = value

  // Update button states
  rainNoBtn.classList.remove("active")
  rainYesBtn.classList.remove("active")
  clickedBtn.classList.add("active")
}

// Attach event listeners to toggle buttons
rainNoBtn.addEventListener("click", handleToggle)
rainYesBtn.addEventListener("click", handleToggle)

// ================================
// Theme Toggle Handler
// ================================

/**
 * Toggles between light and dark themes
 */
function toggleTheme() {
  const html = document.documentElement
  const currentTheme = html.getAttribute("data-theme")

  if (currentTheme === "light") {
    html.removeAttribute("data-theme")
    localStorage.setItem("theme", "dark")
  } else {
    html.setAttribute("data-theme", "light")
    localStorage.setItem("theme", "light")
  }
}

/**
 * Initializes the theme based on saved preference or system preference
 */
function initializeTheme() {
  const savedTheme = localStorage.getItem("theme")

  if (savedTheme === "light") {
    document.documentElement.setAttribute("data-theme", "light")
  } else if (savedTheme === "dark") {
    document.documentElement.removeAttribute("data-theme")
  } else {
    // Check system preference if no saved theme
    if (window.matchMedia && window.matchMedia("(prefers-color-scheme: light)").matches) {
      document.documentElement.setAttribute("data-theme", "light")
    }
  }
}

// Attach theme toggle event listener
themeToggle.addEventListener("click", toggleTheme)

// ================================
// Form Submission Handler
// ================================


/**
 * Handles form submission and generates a mock prediction
 * @param {Event} event - The submit event
 */
function handleSubmit(event) {
  // Prevent default form submission
  event.preventDefault()

  // Collect form data
  const formData = {
    location: document.getElementById("location").value,
    minTemp: Number.parseFloat(document.getElementById("min-temp").value),
    maxTemp: Number.parseFloat(document.getElementById("max-temp").value),
    rainfall: Number.parseFloat(document.getElementById("rainfall").value),
    sunshine: Number.parseFloat(document.getElementById("sunshine").value),
    cloud9am: Number.parseInt(document.getElementById("cloud-9am").value),
    cloud3pm: Number.parseInt(document.getElementById("cloud-3pm").value),
    humidity9am: Number.parseInt(humidity9amSlider.value),
    humidity3pm: Number.parseInt(humidity3pmSlider.value),
    pressure9am: Number.parseFloat(document.getElementById("pressure-9am").value),
    pressure3pm: Number.parseFloat(document.getElementById("pressure-3pm").value),
    windGust: Number.parseFloat(document.getElementById("wind-gust").value),
    rainToday: rainTodayInput.value,
  }

  // Generate prediction 
  const payload = {
  Location: formData.location,
  MinTemp: formData.minTemp,
  MaxTemp: formData.maxTemp,
  Rainfall: formData.rainfall,
  Sunshine: formData.sunshine,
  Cloud9am: formData.cloud9am,
  Cloud3pm: formData.cloud3pm,
  Humidity9am: formData.humidity9am,
  Humidity3pm: formData.humidity3pm,
  Pressure9am: formData.pressure9am,
  Pressure3pm: formData.pressure3pm,
  WindGustSpeed: formData.windGust,
  RainToday: formData.rainToday === "yes" ? "Yes" : "No"
}

fetch("http://127.0.0.1:5000/predict", {
  method: "POST",
  headers: {
    "Content-Type": "application/json"
  },
  body: JSON.stringify(payload)
})
  .then(response => {
    if (!response.ok) {
        throw new Error("Backend error")
    }
    return response.json()
})

  .then(data => {
  if (!data.prediction) {
    throw new Error("Invalid prediction response")
  }

  const rainProbability = Math.round(data.probability * 100)

  const predictionForUI = {
  willRain: data.prediction === "Yes",
  probability: rainProbability,        // ALWAYS rain probability
  confidenceLabel: data.confidence,     // USE backend confidence
  location: formData.location
}


  displayResult(predictionForUI)
})



  .catch(error => {
    console.error("Error calling backend:", error)
  })


}

// Attach form submission handler
predictionForm.addEventListener("submit", handleSubmit)



/**
 * Displays the prediction result in the UI
 * @param {Object} prediction - The prediction object
 */
function displayResult(prediction) {
  if (prediction.willRain) {
    resultIcon.innerHTML = "🌧️"
    resultIcon.className = "result-icon rain"
    resultTitle.textContent = "Rain Likely Tomorrow"
    resultText.textContent =
      `${prediction.confidenceLabel} confidence (${prediction.probability}%) of rain in ${prediction.location} tomorrow.`
  } else {
    resultIcon.innerHTML = "☀️"
    resultIcon.className = "result-icon sun"
    resultTitle.textContent = "Rain Unlikely Tomorrow"
    resultText.textContent =
      `${prediction.confidenceLabel} confidence (${100 - prediction.probability}%) of dry weather in ${prediction.location}.`
  }

  resultSection.classList.remove("hidden")
  resultSection.scrollIntoView({ behavior: "smooth", block: "nearest" })
}



// ================================
// Initialization
// ================================

// Initialize slider values on page load
document.addEventListener("DOMContentLoaded", () => {
  initializeTheme()

  updateSliderValue(humidity9amSlider, humidity9amValue)
  updateSliderValue(humidity3pmSlider, humidity3pmValue)
})
