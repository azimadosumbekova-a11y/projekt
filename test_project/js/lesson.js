const conteiner = document.getElementById("anime-list")

 fetch("https://api.jikan.moe/v4/top/anime?type=ona")
    .then (res => res.json())
    .then(data => {
        data.data.forEach(anime => {
            const card = document.createElement("div")
            card.innerHTML = `
           <h3>${anime.title}</h3>
           <img src="${anime.images.jpg.image_url}" width="150">
            `;
            conteiner.appendChild(card);
        })
    })