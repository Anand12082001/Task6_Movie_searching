# 🎬 OMDB Movie Search (React + Router)

A full-featured movie search app using the **OMDB API**, built with **React**, **React Router**, and clean CSS. Includes search, server-side type filtering, pagination, details page, favorites (localStorage), and robust error handling.

## ✨ Features
- Search movies/series/episodes by title/keyword
- **Server-side type filter** via OMDB (`type=movie|series|episode`) — no `array.filter()` used
- Pagination using OMDB `totalResults`
- Detailed view (poster, year, genre, plot, ratings, cast)
- Favorites management persisted to localStorage
- Clean, responsive UI
- Graceful error and empty states

## 🧰 Tech
React, React Router, HTML/CSS, JavaScript, OMDB API

## 🔑 Setup
1. Create a free API key: https://www.omdbapi.com/apikey.aspx
2. Create `.env` at project root:
