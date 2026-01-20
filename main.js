
// Bài tập------------------------------------------------------------
/*
map: copy mảng cũ và tạo ra một mảng mới dựa theo yêu cầu của bạn
filter:
every: tất cả phải đáp ứng yêu cầu thì mới run
some: chỉ cần 1 cái đáp ứng yêu cầu là sẽ run
reduce: dùng để tính tổng và tích
*/
//Câu 1: khởi tạo Constructor Function
const Product = function (id, name, price, quantity, category, isAvailable) {
    this.id = id,
        this.name = name,
        this.price = price,
        this.quantity = quantity,
        this.category = category,
        this.isAvailable = isAvailable
}

//Câu 2: Khởi tạo mảng product
const products = [
    new Product(1, "iphone7", 199, 2, "điện thoại", false),
    new Product(2, "iphoneXS", 99, 5, "điện thoại", true),
    new Product(3, "macbook", 2999, 25, "laptop", true),
    new Product(4, "ASUS", 899, 0, "laptop", true),
    new Product(5, "ACER", 999, 12, "laptop", true),
    new Product(6, "Ốp lưng", 7, 122, "phụ kiện", true)
];


//Câu 3: Tạo mảng chỉ chứa: name, price của sản phẩm
const cau3 = products.map((e) => {
    return {
        name: e.name,
        price: e.price
    }
});
console.log("3.Dữ liệu đã được lọc: ", cau3);

//Câu 4: Lọc các sản phẩm còn hàng trong kho (quantity > 0)
const cau4 = products.filter((e) => {
    return e.quantity > 0
})
console.log("4.Sản phẩm còn hàng: ", cau4);

//Câu 5: Kiểm tra xem có ít nhất 1 sản phẩm có giá > 30 hay không
const cau5 = products.some((e) => {
    return e.price > 30
})
console.log("5.Có SP > 30: ", cau5);

//Câu 6: Kiểm tra xem tất cả sản phẩm thuộc danh mục "Accessories" có đang được bán (isAvailable = true) hay không?
const cau6 = products
    .filter(e => e.category === "phụ kiện")
    .every(e => e.isAvailable === true)
console.log("6.Tất cả sản phẩm thuộc danh mục Accessories có đang được bán: ", cau6);

//Câu 7: Tính tổng giá trị kho hàng
const cau7 = products.reduce((tongTien, e) => {
    return tongTien + (e.price * e.quantity)
}, 0);
console.log("7.Tổng giá trị: ", cau7);

//Câu 8: Dùng for...of duyệt mảng products và in ra: tên sản phẩm - danh mục - trạng thái
console.log("8.")
for (const e of products) {
    console.log(`Tên sản phẩm: ${e.name}, Danh mục: ${e.category}, Trạng thái: ${e.isAvailable ? "Còn hàng" : "Hết hàng"}`);
}

//Câu 9: Dùng for...in để : in ra tên thuộc tính, in ra giá trị tương ứng
console.log("9.")
for (const product of products) {
    console.log("--- Chi tiết sản phẩm ---");
    for (const key in product) {
        if (Object.hasOwn(product, key)) {
            console.log(`${key}: ${product[key]}`);
        }
    }
}

//Câu 10: Lấy danh sách tên các sản phẩm đang bán và còn hàng
const cau10 = function hangAvailable(products) {
    if (isAvailable == true || quantity > 0) {
        console.log("10.Các sản phẩm còn đang bán trên hệ thống hiện tại: ", `${name}, ${category}, ${isAvailable}`)
    }
}
console.log("Sản phẩm sẵn sàng bán:", cau10);

// Kết thúc bài tập------------------------------------------------------------




/*
Gợi ý:
tạo mảng chị chứa -> map
tính tổng -> reduce


Nộp project là link github
deadline: 
*/

// arrow function không hỗ trợ từ khóa 'this'(chỉ vào đối tượng hiện tại)

let a = 1;
console.log(a);

let array = [1, 2, 3, 4, 7, 6, 5];
let array1 = [1, 2, 3, 4, 7, 6, 5];
let array2 = [1, 2, 3, 4, 7, 6, 5];
let array3 = [1, 2, 3, 4, 7, 6, 5];


//Có 2 loại for sẽ dùng nhiều
//#1
// for (const key in object) {
//     if (!Object.hasOwn(object, key)) continue;

//     const element = object[key];
// }
//#2
// for (const element of array) {
// }

//--
array.push(6);
array.pop();

//--
console.log(array.includes(3));
console.log(array.indexOf(3));
console.log(array.lastIndexOf(3));
array.sort(); //sắp xếp theo bảng mã unicode
// sắp xếp theo giá trị
array.sort((a, b) => {
    if (a, b) return -1;
    if (a == b) return 0;
    if (a > b) return 1;
});
// sắp xếp người lại (từ lớn đến bé) | cách ngắn hơn
array.sort((a, b) => {
    return b - a;
});
console.log("Sắp xếp phần tử từ lớn đến bé:", array);

//--
let result = [];
for (const element of array) {
    result.push(element * 2); //hàm push rất tốn bộ nhớ, hạn chế dùng
}
console.log("Kết quả nhân đôi phần tử mảng bằng for of:", result);

//một cách làm tiết kiệm bộ nhớ hơn là hàm map
//map: một hàm trả về số lượng phần tử mới bằng với số lượng ptu ban đầu
let result1 = array.map(
    function (e) {
        console.log(e);
        if (e % 2) return "số lẻ"
        return "số chẵn"
        //phải return để nó đẩy qua mảng mới (bắt buộc)
    }
);
console.log(result1);

result2 = array1.filter(function (a) {
    return !(a % 2); //thằng nào đạt điều kiện thì mới được thêm vào mảng
})

console.log("filter:", result2);

result3 = array2.every(function (b) {
    return !(b % 2); //tất cả phải đúng thì nó mới thực hiện
})
console.log("every:", result3);

//map = reduce
//song hành cùng với map thì sẽ có 1 hàm đó là 'reduce'
result4 = array3.reduce(function (sum, a) {
    if (!(a % 2)) {
        return sum += a;
    }
})
console.log("reduce:", result4);


//Btap___

let mang = [1, 2, 3, 5, 4];
//map
let bai1 = mang.map(
    function (a) {
        if (a % 2) return "số chẵn"
        return "số chẵn"
    }
)
console.log("btap1: ", bai1);

//reduce
let bai2 = mang.reduce(function (tich, a) {
    return tich * a;
})
console.log("btap2: ", bai2);

//filter
let bai3 = mang.filter(function (a) {
    if (a % 2)
        console.log(mang)
})
console.log("btap3: ", bai3);

//some
let bai4 = mang.some(function (a) {
    return a % 2
})
console.log("btap4: ", bai4);

//every
let bai5 = mang.every(function (a) {
    return a % 3 //in ra các số chia hết cho 3
})
console.log("btap5: ", bai5);


//----
let human1 = {
    name: "Xuan Hiep",
    age: 20,
    family: "Tran",
    score: 10,
    birthday: {
        year: 2004,
        month: 6,
        day: 4
    },
    subjects: ["Toán", "Anh"],
    getFullName: function () {
        return this.name, "", this.family;
    }
}
console.log(human1);

//JSON.stringify(human1) (dùng cái này ở console trên web để lấy)
let json = { "name": "Xuan Hiep", "age": 20, "family": "Tran", "score": 10, "birthday": { "year": 2004, "month": 6, "day": 4 }, "subjects": ["Toán", "Anh"] }
console.log(json);



//----
let Student = function (name, age, familyName, score) {
    this.name = name;
    this.age = age;
    this.familyName = familyName;
    this.score = score;
    this.getFullName = function () {
        return `${familyName} ${name}`;
    }
}

let student1 = new Student("Xuan Hiep", 20, "Tran", 10);
let student2 = new Student("Van A", 21, "Le", 9);
let student3 = new Student("Thi B", 19, "Nguyen", 8);

Student.prototype.mobile = "0123456789"; //thêm sđt cho tất cả các thằng

console.log(student1);
console.log(student2.getFullName());
console.log(student3.score);

let mang7 = [];
mang7.push(student1)
mang7.push(student2)
mang7.push(student3)

console.log(mang7);

let result7 = mang7.map(
    function (a) {
        return {
            fullname: a.getFullName(),
            score: a.score + ".0"
        }
    }
);

console.log(result7);

result = mang7.filter(
    function (a) {
        return a.age < 20;
    }
);

result = mang7.every(
    function (a) {
        return a.age >= 4;
    }
);

// Kiến trúc thường xuyên gặp khi đi làm | Dùng hàm bọc lấy hàm
mang7.sort(
    CompareAgeAndScore(-1)
);

function CompareAgeAndScore(type) {
    return function (a, b) { //trả về 1 hàm 2 tham số
        if (a.age == b.age) return type * (a.score - b.score);
        return type * (a.age - b.age);
    }
}
console.log(mang7);

//---
//Xử lý midowhere bằng cách bọc 1 function bên ngoài và khi cần thì chỉ cần gọi function bên ngoài
// function(a) {
//     return function (req, res, next) {

//     }
// }



