const container = document.getElementById('container');

function add() {
    container.classList.remove('none');
}

function remove() {
    container.classList.add('none');
}

function change() {
    container.classList.toggle('changeform');
}

function toggleText() {
    document.getElementById('extra-text').classList.toggle('hidden');
}