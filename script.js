const videos = document.getElementById("videos");

const photos = [
  "https://i.pinimg.com/1200x/ee/30/7e/ee307e80af29a551b1a5ee96a5ba55b2.jpg",
  "https://picsum.photos/400/250?random=12",
  "https://picsum.photos/400/250?random=13",
  "https://picsum.photos/400/250?random=14",
  "https://picsum.photos/400/250?random=15",
  "https://i.pinimg.com/736x/d2/42/d5/d242d5606dd573a6b115bce46b0b767f.jpg",
  "https://picsum.photos/400/250?random=17",
  "https://picsum.photos/400/250?random=18",
];

const photoData = [
  { title: "JavaScript Tutorial", channel: "Code School" },
  { title: "HTML & CSS Full Course", channel: "Web Dev" },
  { title: "React Basics", channel: "Frontend Pro" },
  { title: "Python for Beginners", channel: "Programming Hub" },
  { title: "Node.js Crash Course", channel: "Backend Dev" },
  { title: "Python for Beginners", channel: "Programming Hub" },
  { title: "Node.js Crash Course", channel: "Backend Dev" },
  { title: "Python for Beginners", channel: "Programming Hub" },
];

const container = document.getElementById("videos");

photoData.forEach((item) => {
  const randomPhoto = photos[Math.floor(Math.random() * photos.length)];

  container.innerHTML += `
    <div class="card">
      <div class="thumb">
        <img src="${randomPhoto}" alt="photo">
      </div>
      <div class="info">
        <div class="title">${item.title}</div>
        <small>${item.channel}</small>
      </div>
    </div>
  `;
});

data.forEach((video) => {
  const card = document.createElement("div");
  card.className = "card";

  card.innerHTML = `
    <div class="thumb"></div>
    <div class="info">
      <div class="title">${video.title}</div>
      <div class="channel">${video.channel}</div>
    </div>
  `;

  videos.appendChild(card);
});
const btnHome = document.getElementById("btn-home");
const btnShorts = document.getElementById("btn-shorts");
const btnSubs = document.getElementById("btn-subs");

const homeVideos = `
  ${data
    .map(
      (video) => `
    <div class="card">
      <div class="thumb"></div>
      <div class="info">
        <div class="title">${video.title}</div>
        <div class="channel">${video.channel}</div>
      </div>
    </div>
  `,
    )
    .join("")}
`;

btnHome.onclick = () => {
  videos.className = "content";
  videos.innerHTML = homeVideos;
};

btnShorts.onclick = () => {
  videos.className = "shorts-container";
  videos.innerHTML = `
    <div class="short">Short Video 1</div>
    <div class="short">Short Video 2</div>
    <div class="short">Short Video 3</div>
  `;
};

btnSubs.onclick = () => {
  videos.className = "content";
  videos.innerHTML = `
    <div class="card">
      <div class="thumb"></div>
      <div class="info">
        <div class="title">Subscribed Channel Video</div>
        <div class="channel">My Channel</div>
      </div>
    </div>
    <div class="card">
      <div class="thumb"></div>
      <div class="info">
        <div class="title">Another Subscription</div>
        <div class="channel">Dev Channel</div>
      </div>
    </div>
  `;
};

const avatar = document.getElementById("avatar");
const profileMenu = document.getElementById("profileMenu");

avatar.addEventListener("click", () => {
  profileMenu.style.display =
    profileMenu.style.display === "block" ? "none" : "block";
});

// сырт жерді басса жабылады
document.addEventListener("click", (e) => {
  if (!avatar.contains(e.target) && !profileMenu.contains(e.target)) {
    profileMenu.style.display = "none";
  }
});
