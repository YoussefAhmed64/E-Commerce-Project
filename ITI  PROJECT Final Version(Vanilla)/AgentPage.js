
const As = [
    {
        name: "Mahmoud",
        role: "Real Estate Broker",
        id: "#104501208961",
        rating: 4,
        company: "Zillow Ltd",
        img: "A1.jpg"
    },
    {
        name: "Youssef",
        role: "Real Estate Consultant",
        id: "#204501208962",
        rating: 5,
        company: "Zillow Ltd",
        img: "A1.jpg"
    },
    {
        name: "mostafa",
        role: "Property A",
        id: "#304501208963",
        rating: 4.7,
        company: "Zillow Ltd",
        img: "A1.jpg"
    }
];


const wrapper = document.getElementById("AsWrapper");
let currentIndex = 0;

function renderAs() {
    wrapper.innerHTML = "";

    
    const visibleAs = As.slice(currentIndex, currentIndex + 2);
    visibleAs.forEach(A => {
        const card = document.createElement("div");
        card.classList.add("A-card");

        card.innerHTML = `
            <div class="A-img">
                <img src="${A.img}" alt="${A.name}">
            </div>
            <div class="A-info">
                <div>
                    <div class="A-name">${A.name}</div>
                    <div class="A-role">${A.role}</div>
                    <div class="A-id">A${A.id.replace(/^#/, '')}</div>
                    <div class="rating"><span>★</span>${A.rating}</div>
                </div>
                <div class="A-footer">
                    
                    <span>${A.company}</span>
                    
                </div>
            </div>
        `;
        wrapper.appendChild(card);
    });
}


document.getElementById("prevBtn").addEventListener("click", () => {
    if (currentIndex > 0) {
        currentIndex--;
        renderAs();
    }
});

document.getElementById("nextBtn").addEventListener("click", () => {
    if (currentIndex < As.length - 2) {
        currentIndex++;
        renderAs();
    }
});


renderAs();
