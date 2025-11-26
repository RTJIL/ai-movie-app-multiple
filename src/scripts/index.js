import { submitQuize } from "./submitQuiz.js"
import { attachValidationListeners } from "./utils.js"
import { renderReset } from "./render.js"

// === SELECTORS ===

const main = document.querySelector("main")

// === EVENT LISTENERS ===

document.addEventListener("submit", (e) => {
  const form = e.target

  if (!form || form.tagName !== "FORM") return

  submitQuize(e)
})

main.addEventListener("click", (e) => {
  if (e.target.id === "reset") {
    renderReset()
  } else if (e.target.id === "next") {
    const visibleMovie = document.querySelector("#movie:not(.hidden)")

    visibleMovie.classList.add("hidden")
    visibleMovie.nextElementSibling.classList.remove("hidden")
  }
})

// TODO: implement chunking with LANGCHAIN for user input
