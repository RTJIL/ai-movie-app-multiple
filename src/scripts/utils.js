import { openai, supabase } from "./config.js"
import { movieApi } from "./config.js"
import movies from "../data/content.js"

export function validate(fields) {
  const form = document.querySelector("form")

  for (const field of fields) {
    const textarea = form.querySelector(`textarea[name="${field.name}"]`)

    if (!textarea) continue

    if (!field.value) {
      textarea.setCustomValidity(`Please fill the ${field.name} field`)
      return false
    }
  }

  return true
}

export function waitForRender() {
  return new Promise((resolve) => setTimeout(resolve, 0))
}

export async function getPoster(title) {
  const apiTitle = title
    .replace(/[^\p{L} ]/gu, "")
    .trim()
    .replace(/\s+/g, "+")
    .toLowerCase()

  const res = await fetch(
    `https://www.omdbapi.com/?apikey=${movieApi}&t=${apiTitle}`
  )
  const movie = await res.json()

  return movie.Poster
}

export function getSizedImage(url, size) {
  return url.replace(/_SX\d+/, `_SX${size}`);
}

export function attachValidationListeners() {
  const form = document.querySelector("form")
  if (!form) return

  form.addEventListener("input", (e) => {
    const field = e.target

    if (field.tagName !== "TEXTAREA") return

    if (field.value.trim() !== "") {
      field.setCustomValidity("")
    }
  })
}

export class AIFunctions {
  static async generateResponse({ userInput, bestMatch }) {
    const messages = [
      {
        role: "developer",
        content: `Act like a professional movie recommender. You will be given the users' preferences, and best matched movie from the database. Answer in no more than 2 sentences 30 words, aligned to user's information. Important to mention time. If no match found say politely that nothing was found to your taste.`,
      },
    ]

    messages.push({
      role: "user",
      content: `uresrs' preferences: ${userInput}. Best matched movie: ${bestMatch}`,
    })

    const completion = await openai.chat.completions.create({
      model: "gpt-4.1-nano",
      messages,
      temperature: 1.1,
      top_p: 0.8,
    })

    return completion.choices[0].message.content
  }

  static async createEmbedding(input) {
    const embedding = await openai.embeddings.create({
      model: "text-embedding-3-small",
      input,
    })

    if (!embedding.data) {
      throw new Error("Failed to create embeddings")
    }

    return embedding.data[0].embedding
  }

  static async isDBEmpty() {
    const { data, error } = await supabase.from("movies").select("id").limit(1)

    if (error) {
      throw new Error("isDBEmpty Error: ", error)
    }

    return data.length === 0
  }

  // insert data to supabase
  static async seedVectorData() {
    const data = await Promise.all(
      movies.map(async (movie) => {
        const { title, releaseYear, content } = movie
        const input = title + " " + releaseYear + " " + content

        const embedding = await this.createEmbedding(input)
        return { content, embedding, title, release_year: releaseYear }
      })
    )

    await supabase.from("movies").insert(data)
    console.log("Data inserted successfully")
  }

  static async getMatchingMovies(userInput) {
    const embedding = await this.createEmbedding(userInput)

    const { data, error } = await supabase.rpc("match_movies", {
      query_embedding: embedding,
      match_threshold: 0.2,
      match_count: 3,
    })

    if (error) {
      throw new Error("getMatchingMovies Error: ", error)
    }

    return data
  }
}

// TODO: store all info
