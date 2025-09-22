// frontend/app.js
const API = "http://localhost:8000/api";
const AUTH = "http://localhost:8000/auth";
const grid = document.getElementById("grid");
const btnLogin = document.getElementById("btn-login");
const modalLogin = document.getElementById("modal-login");
const modalItem = document.getElementById("modal-item");
const btnEnter = document.getElementById("btn-enter");
const btnCancel = document.getElementById("btn-cancel");
const loginEmail = document.getElementById("login-email");
const loginPassword = document.getElementById("login-password");
const loginError = document.getElementById("login-error");

let token = localStorage.getItem("token");
let currentUser = JSON.parse(localStorage.getItem("user") || "null");

document.addEventListener("DOMContentLoaded", () => loadItems());

btnLogin.addEventListener("click", ()=> modalLogin.classList.remove("hidden"));
btnCancel.addEventListener("click", ()=> modalLogin.classList.add("hidden"));

btnEnter.addEventListener("click", async () => {
  loginError.textContent = "";
  try {
    const res = await fetch(AUTH + "/login", {
      method: "POST",
      headers: {"Content-Type":"application/json"},
      body: JSON.stringify({email: loginEmail.value, password: loginPassword.value})
    });
    if(!res.ok){
      const err = await res.json();
      loginError.textContent = err.detail || "Credenciais inválidas";
      return;
    }
    const data = await res.json();
    token = data.access_token;
    currentUser = data.user;
    localStorage.setItem("token", token);
    localStorage.setItem("user", JSON.stringify(currentUser));
    modalLogin.classList.add("hidden");
    loadItems();
  } catch (e){
    loginError.textContent = "Erro de conexão";
  }
});

async function loadItems(){
  grid.innerHTML = "<p>Carregando...</p>";
  try {
    const res = await fetch(API + "/items");
    const items = await res.json();
    renderItems(items);
  } catch(e){
    grid.innerHTML = "<p>Erro ao carregar items</p>";
  }
}

function renderItems(items){
  grid.innerHTML = "";
  items.forEach(it => {
    const card = document.createElement("div");
    card.className = "card";
    card.innerHTML = `
      <img src="${it.image_filename || 'assets/img/placeholder.png'}" alt="${it.title}">
      <div class="title">${it.title}</div>
      <div class="desc">${it.description || ''}</div>
      <div class="actions">
        <button class="open-btn btn">Abrir</button>
        <div style="margin-left:auto">
          <button data-id="${it.id}" class="icon-btn like-btn"><img src="assets/icons/coração.svg" /> <span>${it.likes_count}</span></button>
          <button data-id="${it.id}" class="icon-btn chat-btn"><img src="assets/icons/chat-preto.svg" /> <span>${it.comments_count}</span></button>
        </div>
      </div>
    `;
    const openBtn = card.querySelector(".open-btn");
    openBtn.addEventListener("click", ()=> openItemModal(it));
    card.querySelector(".like-btn").addEventListener("click", (e)=> {
      if(!token){ modalLogin.classList.remove("hidden"); return; }
      toggleLike(it.id, e.currentTarget);
    });
    card.querySelector(".chat-btn").addEventListener("click", ()=> openItemModal(it));
    grid.appendChild(card);
  });
}

let activeItem = null;
function openItemModal(item){
  activeItem = item;
  document.getElementById("item-title").textContent = item.title;
  document.getElementById("item-image").src = item.image_filename;
  document.getElementById("item-desc").textContent = item.description || "";
  document.getElementById("like-count").textContent = item.likes_count;
  document.getElementById("comment-count").textContent = item.comments_count;
  document.getElementById("comments-list").innerHTML = "";
  document.getElementById("comment-input").value = "";
  modalItem.classList.remove("hidden");
  loadComments(item.id);
}

document.getElementById("close-item").addEventListener("click", ()=> modalItem.classList.add("hidden"));

async function toggleLike(itemId, btnEl){
  try {
    const res = await fetch(`${API}/items/${itemId}/like`, {
      method: "POST",
      headers: {"Authorization": "Bearer " + token}
    });
    if(!res.ok){
      const err = await res.json();
      alert(err.detail || "Erro ao curtir");
      return;
    }
    const data = await res.json();
    const span = btnEl.querySelector("span");
    span.textContent = data.liked ? Number(span.textContent)+1 : Number(span.textContent)-1;
    // atualizar contador no modal se aberto
    if(activeItem && activeItem.id === itemId){
      document.getElementById("like-count").textContent = span.textContent;
    }
  } catch(e){
    alert("Erro de conexão");
  }
}

async function loadComments(itemId){
  // chamar endpoint de comentários caso exista (não implementado explicitamente)
  // vamos buscar via /api/items para reter contadores e apenas renderizar sugestão
  try {
    const res = await fetch(`${API}/items`);
    const items = await res.json();
    const item = items.find(x=>x.id===itemId);
    document.getElementById("comment-count").textContent = item.comments_count;
  } catch(e){}
}

document.getElementById("send-comment").addEventListener("click", async ()=>{
  const text = document.getElementById("comment-input").value || "";
  if(text.trim().length < 3){ alert("Não é possível enviar um comentário"); return; }
  if(!token){ modalLogin.classList.remove("hidden"); return; }
  try {
    const res = await fetch(`${API}/items/${activeItem.id}/comments`, {
      method: "POST",
      headers: {"Authorization":"Bearer "+token, "Content-Type":"application/json"},
      body: JSON.stringify({text})
    });
    if(!res.ok){
      const err = await res.json();
      alert(err.detail || "Erro ao enviar comentário");
      return;
    }
    const data = await res.json();
    // atualizar contadores
    document.getElementById("comment-count").textContent = Number(document.getElementById("comment-count").textContent)+1;
    document.getElementById("comments-list").innerHTML += `<div class="comment"><strong>${currentUser ? currentUser.name : "Você"}</strong>: ${data.text}</div>`;
    document.getElementById("comment-input").value = "";
  } catch(e){
    alert("Erro de conexão");
  }
});
