let names = ["Iphone 17PRM", "Samsung Galaxy S24", "RedMagic11ProPlus", "Nokia"];
let prices = [1000, 400, 800, 200];
let stocks = [100, 120, 50, 0];

let choice;
do {
    choice = +prompt(`----- HỆ THỐNG QUẢN LÝ KHO HÀNG -----
        1. Lọc danh mục sản phẩm cao cấp
        2. Kiểm định trạng thái dữ liệu 
        3. Phân tích trạng thái vốn hóa
        4. Triển khai chiến dịch chiết khấu
        5. Truy vấn sản phẩm theo từ khóa
        6. Báo cáo tình trạng tồn kho
        7. Thoát`);

    switch (choice) {
        case 1: {
            premiumProduct();
            break;
        }

        case 2: {
            checkStatus();
            break;
        }

        case 3: {
            totalValue();
            break;
        }

        case 4: {
            applyDiscount();
            break;
        }

        case 5: {
            searchByKeyword();
            break;
        }

        case 6: {
            reportStock();
            break;
        }

        case 7: {
            alert("Cảm ơn bạn đã sử dụng hệ thống quản lý kho hàng!");
            break;
        }

        default: {
            alert("Lựa chọn không hợp lệ! Vui lòng chọn lại!");
        }
    }
} while (choice !== 7);

function premiumProduct() {
    let products = names.filter((name, index) => prices[index] > 500);
    alert("Danh sách sản phẩm cao cấp: " + products);
}

function checkStatus() {
    let checkStock = stocks.some(stock => stock === 0);
    checkStock ? alert("Có sản phẩm hết hàng !") : alert("Tất cả sản phẩm đều còn hàng!");

    let checkPrice = prices.every(price => price > 100);
    checkPrice ? alert("Tất cả sản phẩm đều có giá trên 100") : alert("Có sản phẩm có giá dưới 100");
}

function totalValue() {
    let total = prices.reduce((sum, price, index) => sum + (price * stocks[index]), 0);
    alert("Tổng giá trị kho hàng: " + total);
}

function applyDiscount() {
    prices.forEach((price, index) => {
        prices[index] = price * 0.9;
    });
    console.log(prices.join(" , "));
    alert("Đã áp dụng chiết khấu 10% cho tất cả sản phẩm !");
}

function searchByKeyword() {
    let keyword = prompt("Nhập từ khóa để tìm kiếm sản phẩm:");
    let found = [];
    names.forEach((name, index) => {
        if (name.toLowerCase().includes(keyword.toLowerCase())) {
            found.push(`${name} - Giá : ${prices[index]} - Tồn kho : ${stocks[index]}`);
        }
    });
    alert("Kết quả tìm kiếm: " + found.join(" , "));
}

function reportStock() {
    let report = names.map((name, i) =>`${name} - ${stocks[i] > 0 ? `Còn hàng (${stocks[i]} sản phẩm)` : `Hết hàng`}`);
    console.log(report.join("\n"));
    alert("BÁO CÁO TỒN KHO:\n" + report.join("\n"));
}