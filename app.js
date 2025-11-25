const form = document.querySelector('form');
const input = document.querySelector('#taskInput');
const ul = document.querySelector('#tasks');

form.addEventListener('submit', e => {
    e.preventDefault();
    
    // buat elemen li
    const li = document.createElement('li');
    li.textContent = input.value;

    // buat tombol hapus
    const btn = document.createElement('button');
    btn.textContent = 'X';
    btn.classList.add('delete');

    // ketika tombol hapus di klik → li dihapus
    btn.addEventListener('click', () => {
        li.remove();
    });

    // masukkan tombol ke li
    li.appendChild(btn);

    // masukkan li ke ul
    ul.appendChild(li);

    // kosongkan input
    input.value = '';
});