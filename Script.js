const img = document.querySelector("#runaway-img");
const linksList = document.querySelector("#links-list");
const statusText = document.querySelector("#status");

let isCaught = false;

const articles = [
    { title: "Бесхвостые земноводные", articleUrl: "https://ru.wikipedia.org/wiki/%D0%91%D0%B5%D1%81%D1%85%D0%B2%D0%BE%D1%81%D1%82%D1%8B%D0%B5_%D0%B7%D0%B5%D0%BC%D0%BD%D0%BE%D0%B2%D0%BE%D0%B4%D0%BD%D1%8B%D0%B5" },
    { title: "Древолазы", articleUrl: "https://ru.wikipedia.org/wiki/%D0%94%D1%80%D0%B5%D0%B2%D0%BE%D0%BB%D0%B0%D0%B7%D1%8B" },
    { title: "Квакши", articleUrl: "https://ru.wikipedia.org/wiki/%D0%9A%D0%B2%D0%B0%D0%BA%D1%88%D0%B8" },
    { title: "Австралийские квакши", articleUrl: "https://ru.wikipedia.org/wiki/%D0%90%D0%B2%D1%81%D1%82%D1%80%D0%B0%D0%BB%D0%B8%D0%B9%D1%81%D0%BA%D0%B8%D0%B5_%D0%BA%D0%B2%D0%B0%D0%BA%D1%88%D0%B8" },
    { title: "Лягушка-голиаф", articleUrl: "https://ru.wikipedia.org/wiki/%D0%9B%D1%8F%D0%B3%D1%83%D1%88%D0%BA%D0%B0-%D0%B3%D0%BE%D0%BB%D0%B8%D0%B0%D1%84" }
];

function moveFrogRandomly() {
    const maxX = window.innerWidth - (img.offsetWidth || 200);
    const maxY = window.innerHeight - (img.offsetHeight || 126);
    img.style.left = Math.max(0, Math.random() * maxX) + "px";
    img.style.top = Math.max(0, Math.random() * maxY) + "px";
}

moveFrogRandomly();

function handleMouseMove (event) {
    if (isCaught) return;

    const imgRect = img.getBoundingClientRect();
    const imgX = imgRect.left + imgRect.width / 2;
    const imgY = imgRect.top + imgRect.height / 2;
    const mouseX = event.clientX;
    const mouseY = event.clientY;
    const distanceX = imgX - mouseX;
    const distanceY = imgY - mouseY;
    const distance = Math.sqrt(distanceX * distanceX + distanceY * distanceY);
    const runRadius = 100; 

    if (distance < runRadius) {
        const maxX = window.innerWidth - imgRect.width;
        const maxY = window.innerHeight - imgRect.height;

        let newX = Math.random() * maxX;
        let newY = Math.random() * maxY;

        if (Math.abs(newX - mouseX) < runRadius) {
            newX = (newX + runRadius * 2) % maxX;
        }
        if (Math.abs(newY - mouseY) < runRadius) {
            newY = (newY + runRadius * 2) % maxY;
        }

        img.style.left = `${Math.max(0, newX)}px`;
        img.style.top = `${Math.max(0, newY)}px`;
    }
};

document.addEventListener("mousemove", handleMouseMove);

function getRandomArticle() {
    const randomIndex = Math.floor(Math.random() * articles.length);
    return articles.splice(randomIndex, 1)[0];
}

function handleAnyLinkClick(e) {
    if (e.target.tagName !== "A") return;
    if (!isCaught) return;

    if (articles.length === 0) {
        statusText.innerHTML = "<div>Это была последняя статья.</div><br><div>Узнавай природу, и она станет твоим другом!</div>";
        img.style.opacity = "0.3";
        img.style.cursor = "default";
        linksList.removeEventListener("click", handleAnyLinkClick);
        img.removeEventListener("click", handleFrogClick);
        document.removeEventListener("mousemove", handleMouseMove);
        return;
    }
    isCaught = false;
    img.style.opacity = "1";
    statusText.textContent = `Лягушка сбежала! Осталось статей: ${articles.length}. Поймай её снова.`;
    moveFrogRandomly();
}

function handleFrogClick() {
    if (isCaught || articles.length === 0) return;

    const article = getRandomArticle();
    isCaught = true;
    img.style.opacity = "0.5";

    const li = document.createElement("li");
    const link = document.createElement("a");
    link.href = article.articleUrl;
    link.textContent = article.title;
    link.target = "_blank";

    li.appendChild(link);
    linksList.appendChild(li);

    statusText.textContent = "Открой любую статью из списка, чтобы продолжить.";
};

img.addEventListener("click", handleFrogClick);
linksList.addEventListener("click", handleAnyLinkClick);