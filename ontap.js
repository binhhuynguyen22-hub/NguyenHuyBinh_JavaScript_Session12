let warriors = [
  { id: "W001", name: "Musashi", class: "Samurai", attack: 85, defense: 60 },
  { id: "W002", name: "Ragnar", class: "Viking", attack: 92, defense: 70 },
  {
    id: "W003",
    name: "Spartacus",
    class: "Gladiator",
    attack: 80,
    defense: 65,
  },
  { id: "W004", name: "Lancelot", class: "Knight", attack: 75, defense: 85 },
  { id: "W005", name: "Leonidas", class: "Spartan", attack: 88, defense: 72 },
];
const displayGuild = () => {
    warriors.forEach((item) => {
        console.log(
          `id: ${item.id}|tên: ${item.name}|class: ${item.class}|attack: ${item.attack}|defense: ${item.defense}`
        );
    });
};
const addWarrios = () => {
    let id = prompt("Nhập id mới (VD: W006): ").trim().toUpperCase();
     if (!id) {
        alert("ID không được để trống!");
        return;
    }
    const existingWarrior = warriors.find(w => w.id === id);
    if (existingWarrior) {
        alert("ID đã tồn tại!");
        return;
    }
    let name = prompt("Nhập tên chiến binh mới: ").trim().toLowerCase();
    if(!name){
        alert("Tên k được để trống");
        return;
    }
    const checkName = warriors.find(w => w.name.toLowerCase() === name);
    if(checkName){
        alert("Tên đã tồn tại");
    }

    let warriorClass = prompt("Nhập class mới: ").trim();
    let attack = +prompt("Nhập chỉ số attack: ");
    let defense = +prompt("Nhập chỉ số defense: ");

    warriors.push({
        id,
        name,
        class: warriorClass,
        attack,
        defense
    });
    alert("Thêm chiến binh thành công!");
};
let choice;
do {
  choice = +prompt(
    `======================================
    ANCIENT WARRIORS GUILD - QUẢN LÝ GUILD
    =======================================
    1. Hiển thị danh sách chiến binh hiện tại
    2. Thêm chiến binh mới
    3. Xóa chiến binh
    4. Cập nhật thông tin chiến binh
    5. Tìm kiếm chiến binh (Theo tên hoặc class)
    6. Tính tổng sức mạnh guild (attack + defense)
    7. Sắp xếp danh sách theo attack
    8. Kiểm tra độ cân bằng guild theo class
    9. Mô phỏng trận chiến 1v1
    0. Thoát chương trình
    ========================================`,
  );
  switch (choice) {
    case 1:
        displayGuild();
        break;
    case 2:
        addWarrios();
        break;
    case 3:
        break;
    case 4:
        break;
    case 5:
        break;
    case 6:
        break;
    case 7:
        break;
    case 8:
        break;
    case 9:
        break;
    case 0:
        alert("Tạm biệt");
        break;
  
    default:
        break;
  }
} while (choice !== 0);
