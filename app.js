let me=null;
let currentChat=null;

/* AUTH */
async function register(){
const email=emailInput();
const pass=passwordInput();
const username=document.getElementById("username").value;

const {data,error}=await sb.auth.signUp({
email:email.value,
password:pass.value
});

if(error) return alert(error.message);

await sb.from("profiles").insert({
id:data.user.id,
username,
premium:false
});

alert("registered");
}

async function login(){
const email=emailInput();
const pass=passwordInput();

const {data,error}=await sb.auth.signInWithPassword({
email:email.value,
password:pass.value
});

if(error) return alert(error.message);

me=data.user;
document.getElementById("auth").style.display="none";
document.getElementById("app").style.display="flex";
loadUsers();
}

/* USERS */
async function loadUsers(){
const {data}=await sb.from("profiles").select("*");

const box=document.getElementById("users");
box.innerHTML="";

data.forEach(u=>{
const div=document.createElement("div");
div.innerText=u.username+(u.premium?" 💎":"");
div.onclick=()=>startDM(u.id);
box.appendChild(div);
});
}

/* SEARCH */
async function searchUsers(){
const q=document.getElementById("search").value;

const {data}=await sb.from("profiles")
.ilike("username","%"+q+"%")
.select();

document.getElementById("users").innerHTML="";

data.forEach(u=>{
const div=document.createElement("div");
div.innerText=u.username;
div.onclick=()=>startDM(u.id);
document.getElementById("users").appendChild(div);
});
}

/* CHAT CORE (simplified) */
async function startDM(uid){
const {data:chat}=await sb.from("chats").insert({
type:"dm",
name:"dm"
}).select().single();

await sb.from("chat_members").insert([
{chat_id:chat.id,user_id:me.id},
{chat_id:chat.id,user_id:uid}
]);

currentChat=chat.id;
loadMessages();
}

async function loadMessages(){
const {data}=await sb.from("messages")
.select("*")
.eq("chat_id",currentChat);

const box=document.getElementById("messages");
box.innerHTML="";

data.forEach(render);
}

function render(m){
const div=document.createElement("div");
div.className="msg "+(m.sender==me.id?"me":"other");
div.innerText=m.content;
document.getElementById("messages").appendChild(div);
}

async function send(){
await sb.from("messages").insert({
chat_id:currentChat,
sender:me.id,
content:document.getElementById("msg").value
});
document.getElementById("msg").value="";
loadMessages();
}

/* helpers */
function emailInput(){return document.getElementById("email");}
function passwordInput(){return document.getElementById("password");}
