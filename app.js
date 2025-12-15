const loginUser = localStorage.getItem("loginUser");
if (!loginUser) location.href = "login.html";

const users = JSON.parse(localStorage.getItem("users"));
const me = users.find(u => u.username === loginUser);

let posts = JSON.parse(localStorage.getItem("posts")) || [];

function addPost() {
    posts.unshift({
        user: me.username,
        photo: me.photo,
        text: postText.value,
        comments: [],
        likes: 0
    });
    postText.value = "";
    save();
}

function addComment(i) {
    const input = document.getElementById(`c${i}`);
    posts[i].comments.push({
        user: me.username,
        photo: me.photo,
        text: input.value
    });
    input.value = "";
    save();
}

function save() {
    localStorage.setItem("posts", JSON.stringify(posts));
    render();
}

function render() {
    feed.innerHTML = "";
    posts.forEach((p, i) => {
        feed.innerHTML += `
        <div class="post">
            <div class="post-header">
                <img src="${p.photo}">
                <strong>${p.user}</strong>
            </div>
            <p>${p.text}</p>

            <div class="comments">
                ${p.comments.map(c => `
                    <div class="comment">
                        <img src="${c.photo}">
                        <span><b>${c.user}</b> ${c.text}</span>
                    </div>
                `).join("")}
            </div>

            <input id="c${i}" placeholder="Tulis komentar...">
            <button onclick="addComment(${i})">Kirim</button>
        </div>
        `;
    });
}

render();
