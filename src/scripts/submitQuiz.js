import { validate, waitForRender, getPoster, AIFunctions } from "./utils.js"
import { renderLoading, renderResult, renderError } from "./render.js"
import { formPersonal } from "./components.js"
import { result } from "./components.js"

let userInput = {}
let loading = false
let userNumber = 0

export async function submitQuize(e) {
  e.preventDefault()

  // === SELECTORS ===
  const main = document.querySelector("main")
  const name = document.getElementById("name")
  const counter = document.getElementById("count")
  const form = document.querySelector("form")
  const button = document.querySelector("button[type='submit']")
  const resultContainer = document.getElementById("result")

  const formData = new FormData(form)

  for (const [key, value] of formData.entries()) {
    if (!userNumber) {
      userInput[key] = value
    } else {
      if (!userInput[userNumber]) {
        userInput[userNumber] = {}
      }
      userInput[userNumber][key] = value
    }
  }

  const peopleNumber = Number(userInput.people ?? 0)

  if (form.id === "general") {
    form.remove()
    main.insertAdjacentHTML("beforeend", formPersonal)

    name.classList.toggle("hidden")
    counter.classList.toggle("hidden")

    userNumber++
  } else if (form.id === "personal" && userNumber < peopleNumber) {
    form.reset()

    userNumber++

    if (userNumber === peopleNumber) {
      button.textContent = "Get Movies"
    }
  } else if (form.id === "personal" && userNumber === peopleNumber) {
    if (loading) return
    loading = true

    form.remove()

    renderLoading()
    waitForRender()

    try {
      const isDBEmpty = await AIFunctions.isDBEmpty()
      if (isDBEmpty) {
        await AIFunctions.seedVectorData()
      }

      const bestMatch = await AIFunctions.getMatchingMovies(
        JSON.stringify(userInput)
      )

      let matchedMoviesHTML = ""
      for (const [i, movie] of bestMatch.entries()) {
        const title = movie?.title || "No match found"
        const releaseYear = movie?.release_year || ""

        const [response, posterUrl] = await Promise.all([
          AIFunctions.generateResponse({
            userInput: JSON.stringify(userInput),
            bestMatch: JSON.stringify(movie),
          }),
          getPoster(title),
        ])

        matchedMoviesHTML += result({
          title,
          releaseYear,
          response,
          posterUrl,
          resultNumber: i,
          resultId: i !== bestMatch.length - 1 ? "next" : "reset",
        })
      }

      resultContainer.innerHTML = matchedMoviesHTML
      main.style.flex = "1"
    } catch (error) {
      renderError(error.message)
      // console.error(error)
    } finally {
      loading = false
      userInput = {}
      userNumber = 0
    }
  }

  if (userNumber && userNumber <= peopleNumber) {
    counter.textContent = userNumber
  }
}
