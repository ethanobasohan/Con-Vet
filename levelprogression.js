//file

function getCurrentUsername() {
  return localStorage.getItem("username") || sessionStorage.getItem("username");
}

document.addEventListener("DOMContentLoaded", async function() {
  const levels = document.querySelectorAll("#levels-container .level");
  const username = getCurrentUsername();
  let stars = {};

  try {
    if (username) {
    console.log('user recognized');
      const response = await fetch(`/getUserProgress?username=${encodeURIComponent(username)}`);
      if (response.ok) {
        const data = await response.json();
        if (data.stars) {
          stars = data.stars;
        }
      } else {
        console.warn('Problem with server using local data instead');
      }
    }
  } catch (error) {
    console.error("Error fetching data", error);
  }

  
  if (Object.keys(stars).length === 0) {
    levels.forEach(level => {
      const levelName = level.dataset.level;
      const savedStars = parseInt(localStorage.getItem(`${levelName}_stars`), 10);
      if (!isNaN(savedStars)) {
        stars[levelName] = savedStars;
      }
    });
  }


  levels.forEach(level => {
    const levelName = level.dataset.level;
    if (levelName === "level1") {
      level.classList.remove("locked");
      level.style.display = "";  
      return;
    }

    const levelNum = parseInt(levelName.replace("level", ""), 10);
    const prevLevelName = `level${levelNum - 1}`;
    const prevStars = stars[prevLevelName] || 0;

    
    if (prevStars >= 1) {
      level.classList.remove("locked");
      level.style.display = "";
    } else {
     
      level.classList.add("locked");
      const link = level.querySelector("a");
      if (link) link.removeAttribute("href");
      level.style.display = "none";
    }
  });
});

function saveLevelProgress(levelName, starCount) {
  const username = getCurrentUsername();
  if (username) {
    fetch('/updateLevelStars', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ username, levelName, stars: starCount })
    })
    .then(response => response.json())
    .then(data => console.log("Progress saved", data.message))
    .catch(error => console.error("Error saving progress:", error));
  } else {
    localStorage.setItem(`${levelName}_stars`, starCount);
    console.log(`Locally saved ${levelName}: ${starCount} stars`);
  }
}
