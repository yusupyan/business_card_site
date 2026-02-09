
const serviceCards = document.querySelectorAll('.service-card');

const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('show');
        }
    });
}, { threshold: 0.2 });

serviceCards.forEach(card => observer.observe(card));

//прогресс


//пруф
const proof = document.querySelector(".proof");

const proofObserver = new IntersectionObserver(
    entries => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                proof.classList.add("show");
            }
        });
    },
    { threshold: 0.3 }
);

proofObserver.observe(proof);
const scrollTopBtn = document.getElementById("scrollTopBtn");
const heroSection = document.querySelector(".hero");

const heroObserver = new IntersectionObserver(
    ([entry]) => {
        if (!entry.isIntersecting) {
            scrollTopBtn.classList.add("show");
        } else {
            scrollTopBtn.classList.remove("show");
        }
    },
    {
        threshold: 0.1
    }
);

heroObserver.observe(heroSection);

scrollTopBtn.addEventListener("click", () => {
    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
});
const board = document.querySelector(".process-board");
const cards = document.querySelectorAll(".process-card");
const ball = document.getElementById("processBall");
const checkpoints = document.querySelectorAll(".checkpoint");

const GAP = 18; // расстояние от карточки до чекпоинта
function positionCheckpoints() {
    checkpoints.forEach((checkpoint, index) => {
        const { x, y } = getCheckpoint(cards[index], index);

        checkpoint.style.left = `${x}px`;
        checkpoint.style.top = `${y}px`;
    });
}

function getCheckpoint(card, index) {
    const cardRect = card.getBoundingClientRect();
    const boardRect = board.getBoundingClientRect();

    const centerX =
        cardRect.left + cardRect.width / 2 - boardRect.left;

    const isEven = (index + 1) % 2 === 0;

    const y = isEven
        // 2 и 4 → НАД карточкой
        ? cardRect.top - boardRect.top - GAP
        // 1, 3, 5 → ПОД карточкой
        : cardRect.bottom - boardRect.top + GAP;

    return { x: centerX, y };
}

function moveBall(index) {
    const { x, y } = getCheckpoint(cards[index], index);

    ball.style.left = `${x}px`;
    ball.style.top = `${y}px`;

    checkpoints.forEach((cp, i) => {
        cp.classList.toggle("active", i === index);
    });
}

positionCheckpoints();
moveBall(0);

cards.forEach((card, index) => {
    card.addEventListener("mouseenter", () => {
        moveBall(index);
    });
});

window.addEventListener("resize", () => {
    positionCheckpoints();
    moveBall(0);
});

