// Lista de presentes
const itensPresente = [
    {
        nome: "Jogo de Panelas",
        imagem: "https://images.unsplash.com/photo-1578500494198-246f612d03b3?w=800"
    },
    {
        nome: "Airfryer Fritadeira Forno",
        imagem: "https://images.unsplash.com/photo-1584568694244-14fbdf83bd30?w=800"
    },
    {
        nome: "Conjunto de Pratos",
        imagem: "https://images.unsplash.com/photo-1576020799627-aeac74d58064?w=800"
    },
    {
        nome: "Jogo de Talheres",
        imagem: "https://images.unsplash.com/photo-1584346133934-a3afd2a33c4f?w=800"
    },
    {
        nome: "Jogo de Cama Casal",
        imagem: "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?w=800"
    },
    {
        nome: "Toalhas de Banho",
        imagem: "https://images.unsplash.com/photo-1631049035637-4c6c4e43f520?w=800"
    },
    {
        nome: "Edredom / Cobertor",
        imagem: "https://images.unsplash.com/photo-1584121226171-a627c35d63c0?w=800"
    },
    {
        nome: "Lençol",
        imagem: "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?w=800"
    },
    {
        nome: "Cafeteira Expresso",
        imagem: "https://images.unsplash.com/photo-1517701604599-bb29b565090c?w=800"
    },
    {
        nome: "Multiprocessador",
        imagem: "https://images.unsplash.com/photo-1570222094114-d054a817e56b?w=800"
    },
    {
        nome: "Aspirador Robô Inteligente",
        imagem: "https://images.unsplash.com/photo-1585771724684-38269d6639fd?w=800"
    },
    {
        nome: "Lava-Louças",
        imagem: "https://images.unsplash.com/photo-1586208958839-06c17cacdf08?w=800"
    }
];

// Carregar itens ao iniciar
document.addEventListener('DOMContentLoaded', () => {
    carregarPresentes();
    carregarReservados();
});

// Função para carregar presentes
function carregarPresentes() {
    const container = document.getElementById('gifts-container');
    container.innerHTML = '';

    itensPresente.forEach((item, index) => {
        const card = document.createElement('div');
        card.className = 'gift-card';
        card.id = `card-${index}`;

        card.innerHTML = `
            <img
                src="${item.imagem}"
                alt="${item.nome}"
                class="gift-image"
                onerror="this.src='https://via.placeholder.com/800x600?text=${encodeURIComponent(item.nome)}'"
            >
            <div class="gift-content">
                <div class="gift-title">${item.nome}</div>
                <button
                    class="gift-btn"
                    onclick="reservarItem(${index}, '${item.nome}')">
                    Presentear 🎁
                </button>
            </div>
        `;

        container.appendChild(card);
    });
}

// Função para reservar item
function reservarItem(id, nome) {
    const card = document.getElementById(`card-${id}`);
    const btn = card.querySelector('.gift-btn');

    if (!card.classList.contains('reserved')) {
        const confirmar = confirm(
            `Você gostaria de escolher "${nome}" como presente para Vanessa e Douglas?`
        );

        if (confirmar) {
            card.classList.add('reserved');
            btn.innerText = 'Escolhido ✓';

            // Salvar no localStorage
            salvarReservado(id, nome);

            alert(
                `Muito obrigado! Você escolheu presentear com: ${nome}. 💕`
            );
        }
    }
}

// Função para salvar reservado
function salvarReservado(id, nome) {
    let reservados = JSON.parse(localStorage.getItem('reservados')) || {};
    reservados[id] = nome;
    localStorage.setItem('reservados', JSON.stringify(reservados));
}

// Função para carregar reservados do localStorage
function carregarReservados() {
    const reservados = JSON.parse(localStorage.getItem('reservados')) || {};
    
    Object.keys(reservados).forEach(id => {
        const card = document.getElementById(`card-${id}`);
        if (card) {
            card.classList.add('reserved');
            const btn = card.querySelector('.gift-btn');
            btn.innerText = 'Escolhido ✓';
        }
    });
}

// Função para copiar PIX
function copiarPix() {
    const chave = document.getElementById('pix-chave').innerText;

    navigator.clipboard.writeText(chave).then(() => {
        const toast = document.getElementById('toast');
        toast.classList.add('show');

        setTimeout(() => {
            toast.classList.remove('show');
        }, 3000);
    }).catch(() => {
        alert('Erro ao copiar. Tente novamente.');
    });
}