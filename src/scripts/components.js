import { getSizedImage } from "./utils.js"

export const formPersonal = `
      <form id="personal" class="content">
        <section class="form__section">
          <label for="favourite">What’s your favorite movie and why?</label>
          <textarea
            required
            placeholder="The Shawshank Redemption. Because it taught me to never give up hope no matter how hard life gets"
            id="favourite"
            name="favourite"
            class="input"
          ></textarea>
        </section>

        <section class="form__section">
          <fieldset>
            <legend>Are you in the mood for something new or a classic?</legend>

            <label for="new" class="radio-btn">
              <input
                required
                type="radio"
                value="new"
                id="new"
                class="input"
                name="year"
              />
              <span>New</span>
            </label>

            <label for="classic" class="radio-btn">
              <input
                type="radio"
                value="classic"
                id="classic"
                class="input"
                name="year"
              />
              <span>Classic</span>
            </label>
          </fieldset>
        </section>

        <section class="form__section">
          <fieldset>
            <legend>What are you in the mood for?</legend>

            <label for="fun" class="radio-btn">
              <input
                required
                type="radio"
                value="fun"
                id="fun"
                class="input"
                name="mood"
              />
              <span>Fun</span>
            </label>

            <label for="serious" class="radio-btn">
              <input
                type="radio"
                value="serious"
                id="serious"
                class="input"
                name="mood"
              />
              <span>Serious</span>
            </label>

            <label for="inspiring" class="radio-btn">
              <input
                type="radio"
                value="inspiring"
                id="inspiring"
                class="input"
                name="mood"
              />
              <span>Inspiring</span>
            </label>

            <label for="scary" class="radio-btn">
              <input
                type="radio"
                value="scary"
                id="scary"
                class="input"
                name="mood"
              />
              <span>Scary</span>
            </label>
          </fieldset>
        </section>

        <section class="form__section">
          <label for="character">
            Which famous film person would you love to be stranded on an island
            with and why?
          </label>
          <textarea
            required
            placeholder="Tom Hanks because he is really funny and can do the voice of Woody"
            id="character"
            name="character"
            class="input"
          ></textarea>
        </section>
        <button type="submit" id="submit" class="margin">Next Person</button>
      </form>
`

export const formGeneral = `
      <form id="general" class="content">
        <div class="textarea-wrapper">
          <input
            required
            placeholder=" "
            name="people"
            id="people"
            class="input"
            type="number"
            min="1"
            max="10"
            aria-label="How many people?"
          />
          <p class="fake-placeholder">How many people?</p>
        </div>

        <div class="textarea-wrapper">
          <textarea
            required
            placeholder=" "
            name="time"
            id="time"
            class="input"
            aria-label="How much time do you have?"
          ></textarea>
          <p class="fake-placeholder">How much time do you have?</p>
        </div>

        <button type="submit">Start</button>
      </form>
`

export function result({
  title,
  releaseYear,
  response,
  posterUrl,
  resultNumber,
  resultId,
}) {
  const buttonText = resultId === "next" ? "Next Movie" : "Go Again"
  const isHidden = resultNumber === 0 ? "" : "hidden"

  const isMobile = window.innerWidth < 768

  const baseSrc = isMobile
    ? getSizedImage(posterUrl, 400)
    : getSizedImage(posterUrl, 600)

  const src600 = getSizedImage(posterUrl, 600)
  const src900 = getSizedImage(posterUrl, 900)

  return `
    <article class="movie ${isHidden}" id="movie">
      <div class="info">
        <h2>${title} (${releaseYear})</h2>
        
        <div class="poster">
          <img
            loading="lazy"
            decoding="async"
            src="${baseSrc}"
            srcset="${src600} 600w, ${src900} 900w"
            sizes="348px"
            width="348"
            height="503"
            alt="${title} poster"
          />
        </div>

        <p class="movie__response">${response}</p>
      </div>

      <button type="button" class="margin" id="${resultId}">
        ${buttonText}
      </button>
    </article>
 `
}

export const loading = `
  <section id="loading" class="loading" aria-label="Loading">
    <span class="loader"></span>
  </section>
`
