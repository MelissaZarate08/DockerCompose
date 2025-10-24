const backendOrigin = "http://"+location.hostname+":5000";

async function fetchSurname() {
  try {
    const r = await fetch(`${backendOrigin}/zarate`);
    const j = await r.json();
    document.getElementById('surnameResult').innerText = j.fullName;
  } catch (e) {
    document.getElementById('surnameResult').innerText = 'Error al conectar al backend';
  }
}

async function loadUsers() {
  try {
    const r = await fetch(`${backendOrigin}/users`);
    const users = await r.json();
    const ul = document.getElementById('usersList');
    ul.innerHTML = users.map(u => `<li>#${u.id} — ${u.name} (${u.email || '-'}) 
      <button onclick="deleteUser(${u.id})">Eliminar</button>
      <button onclick="editUser(${u.id})">Editar</button>
    </li>`).join('');
  } catch (e) {
    document.getElementById('usersList').innerText = 'Error al cargar usuarios';
  }
}

async function createUser() {
  const name = document.getElementById('name').value;
  const email = document.getElementById('email').value;
  await fetch(`${backendOrigin}/users`, {method:'POST', headers:{'Content-Type':'application/json'}, body: JSON.stringify({name,email})});
  await loadUsers();
}

async function deleteUser(id) {
  await fetch(`${backendOrigin}/users/${id}`, {method:'DELETE'});
  await loadUsers();
}

async function editUser(id) {
  const name = prompt('Nuevo nombre:');
  const email = prompt('Nuevo email:');
  if (!name) return;
  await fetch(`${backendOrigin}/users/${id}`, {method:'PUT', headers:{'Content-Type':'application/json'}, body: JSON.stringify({name,email})});
  await loadUsers();
}

document.getElementById('createBtn').addEventListener('click', createUser);
document.getElementById('refreshBtn').addEventListener('click', loadUsers);

fetchSurname();
loadUsers();
