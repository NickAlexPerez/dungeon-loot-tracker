const lootForm = document.getElementById('lootForm');
const lootList = document.getElementById('lootList');

async function fetchLoot() {
    const response = await fetch('/loot');
    const lootItems = await response.json();

    lootList.innerHTML = '';
    lootItems.forEach((item) => {
        const li = document.createElement('li');
        li.textContent = `${item.name} (${item.type}) - ${item.value} gold`;
        lootList.appendChild(li);
    });
}

lootForm.addEventListener('submit', async (e) => {
    e.preventDefault();

    const newLoot = {
        name: document.getElementById('lootName').value,
        type: document.getElementById('lootType').value,
        value: parseInt(document.getElementById('lootValue').value)
    };

    await fetch('/loot', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(newLoot)
    });

    lootForm.reset();
    fetchLoot();
});

fetchLoot();
