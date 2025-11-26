import { loading, result, formGeneral } from "./components.js"

export function renderLoading() {
  const resultContainer = document.getElementById("result")
  const formElement = document.querySelector("form")
  const header = document.querySelector("header")

  if (formElement) {
    formElement.classList.add("hidden")
  }

  if (header) {
    header.classList.add("hidden")
  }

  resultContainer.classList.remove("hidden")
  resultContainer.innerHTML = loading
}

export function renderError(error) {
  const resultContainer = document.getElementById("result")
  resultContainer.innerHTML = `
    <p class="error">${error}</p>
    <button type="button" id="reset">Back</button>
  `
}

export function renderResult({
  title,
  releaseYear,
  response,
  posterUrl,
  resultId,
}) {
  const resultContainer = document.getElementById("result")

  resultContainer.classList.remove("hidden")

  resultContainer.insertAdjacentHTML(
    "beforeend",
    result({
      title,
      releaseYear,
      response,
      posterUrl,
      resultId,
    })
  )
}

export function renderReset() {
  const resultContainer = document.getElementById("result")
  const header = document.querySelector("header")
  const main = document.querySelector("main")

  resultContainer.innerHTML = ""
  resultContainer.classList.add("hidden")
  header.classList.remove("hidden")
  main.insertAdjacentHTML("beforeend", formGeneral)
  main.style.flex = "0"
}
