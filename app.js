/*
    Các khu vực trong tour VR.
    Mỗi khu vực có ảnh nền, tên, và điểm chuyển tiếp.
*/

const locations = {

    gate: {
        image: "#gate",          // id của ảnh 360 cho khu vực Cổng Trường
        title: "Cổng Trường",   // chữ sẽ hiển thị trong scene

        next1: {
            target: "yard"       // nhấn hotspot 1 sẽ chuyển tới sân trường
        }
    },

    yard: {
        image: "#yard",
        title: "Sân Trường",

        next1: {
            target: "hall"       // từ sân trường đi tới hội trường
        }
    },

    hall: {
        image: "#hall",
        title: "Hội Trường",

        next1: {
            target: "yard"       // từ hội trường có thể quay lại sân trường
        },

        next2: {
            target: "parking"    // và có thêm hotspot 2 tới bãi đỗ xe
        }
    },

    parking: {
        image: "#parking",
        title: "Bãi Đỗ Xe",

        next1: {
            target: "gate"       // từ bãi đỗ xe quay về cổng trường
        }
    }

};

/*
    Lưu khu vực đang hiển thị.
    Ban đầu bắt đầu từ "gate".
*/

let currentLocation = "gate";

/*
    Lấy entity trên trang để điều khiển.
    Những entity này sẽ được cập nhật khi đổi khu vực.
*/

const sky = document.querySelector("#sky");
const text = document.querySelector("#locationText");
const hotspot1 = document.querySelector("#hotspot1");
const hotspot2 = document.querySelector("#hotspot2");

/*
    Hàm loadLocation(name)
    - name là id của khu vực muốn chuyển tới.
    - Cập nhật ảnh background, chữ hiển thị và trạng thái visible của hotspot.
*/

function loadLocation(name)
{
    currentLocation = name;

    const place = locations[name];

    // Đổi ảnh nền 360
    sky.setAttribute("src", place.image);

    // Đổi tên hiện lên màn hình
    text.setAttribute("value", place.title);

    // Nếu có next1 thì hiển thị hotspot1, nếu không thì ẩn
    if(place.next1)
    {
        hotspot1.setAttribute("visible", true);
    }
    else
    {
        hotspot1.setAttribute("visible", false);
    }

    // Nếu có next2 thì hiển thị hotspot2, nếu không thì ẩn
    if(place.next2)
    {
        hotspot2.setAttribute("visible", true);
    }
    else
    {
        hotspot2.setAttribute("visible", false);
    }
}

/*
    Khi người dùng click hotspot 1.
    Nó sẽ đọc target của next1 từ khu vực hiện tại.
*/

hotspot1.addEventListener("click", () =>
{
    const place = locations[currentLocation];

    if(place.next1)
    {
        loadLocation(place.next1.target);
    }
});

/*
    Khi người dùng click hotspot 2.
    Nó sẽ đọc target của next2 từ khu vực hiện tại.
*/

hotspot2.addEventListener("click", () =>
{
    const place = locations[currentLocation];

    if(place.next2)
    {
        loadLocation(place.next2.target);
    }
});