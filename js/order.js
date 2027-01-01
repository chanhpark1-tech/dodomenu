
// ========================================
// 오더 관리
// ========================================


// 테스트용 주문 데이터

const orders = [
    {
        id: 1,
        table: 1,
        time: "18:32",
        status: "new",
        items: [
            { name: "후라이드 치킨", quantity: 1 },
            { name: "생맥주", quantity: 2 }
        ],
        total: 29000
    },
    {
        id: 2,
        table: 3,
        time: "18:25",
        status: "confirmed",
        items: [
            { name: "양념치킨", quantity: 1 },
            { name: "콜라", quantity: 1 }
        ],
        total: 24000
    }
];

let currentFilter = "all";


// 오더 관리 초기화

export function initOrderPage() {

    document.getElementById("allOrdersBtn")
        .onclick = () => setOrderFilter("all");

    document.getElementById("newOrdersBtn")
        .onclick = () => setOrderFilter("new");

    document.getElementById("confirmedOrdersBtn")
        .onclick = () => setOrderFilter("confirmed");

    document.getElementById("completedOrdersBtn")
        .onclick = () => setOrderFilter("completed");

    setOrderFilter(currentFilter);
}


// 주문 필터 변경

function setOrderFilter(filter) {

    currentFilter = filter;

    const buttonIds = {
        all: "allOrdersBtn",
        new: "newOrdersBtn",
        confirmed: "confirmedOrdersBtn",
        completed: "completedOrdersBtn"
    };

    document.querySelectorAll(".order-filter button")
        .forEach(button => {
            button.classList.remove("active");
        });

    document.getElementById(buttonIds[filter])
        .classList.add("active");

    renderOrders();
}


// 주문 목록 출력

function renderOrders() {

    const orderList =
        document.getElementById("orderList");

    const filteredOrders = orders.filter(order => {
        return currentFilter === "all"
            || order.status === currentFilter;
    });

    if (filteredOrders.length === 0) {

        orderList.innerHTML = `
            <p class="empty-message">
                접수된 주문이 없습니다.
            </p>
        `;

        return;
    }

    orderList.innerHTML = filteredOrders
        .map(order => createOrderCard(order))
        .join("");
		
	// 주문 처리 버튼 이벤트 등록

orderList.querySelectorAll(".order-action")
    .forEach(button => {

        button.addEventListener("click", () => {

            const orderId =
                Number(button.dataset.orderId);

            updateOrderStatus(orderId);

        });

    });
}


// 주문 카드 생성

function createOrderCard(order) {

    const statusNames = {
        new: "신규",
        confirmed: "확인",
        completed: "완료"
    };

    const buttonNames = {
        new: "주문 확인",
        confirmed: "처리 완료",
        completed: "완료됨"
    };

    const itemsHTML = order.items.map(item => `
        <div class="order-item">
            <span>${item.name}</span>
            <span>${item.quantity}개</span>
        </div>
    `).join("");

    return `
        <div class="order-card">

            <div class="order-card-header">

                <span class="table-name">
                    ${order.table}번 테이블
                </span>

                <span class="order-status ${order.status}">
                    ${statusNames[order.status]}
                </span>

            </div>

            <div class="order-time">
                ${order.time}
            </div>

            <div class="order-items">
                ${itemsHTML}
            </div>

            <div class="order-total">
                ${order.total.toLocaleString()}원
            </div>

            <button class="order-action"
                data-order-id="${order.id}"
                ${order.status === "completed"
                    ? "disabled" : ""}>

                ${buttonNames[order.status]}

            </button>

        </div>
    `;
}


// 주문 상태 변경

function updateOrderStatus(orderId) {

    const order = orders.find(
        item => item.id === orderId
    );

    if (!order) return;

    if (order.status === "new") {

        order.status = "confirmed";

    } else if (order.status === "confirmed") {

        order.status = "completed";

    }

    renderOrders();
}
