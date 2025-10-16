// Mock данные для демонстрации с тирами и качествами
const mockMarketData = [
    {
        id: 1,
        name: "T4_WOOD",
        displayName: "Сосновое бревно",
        tier: 4,
        type: "Resource",
        category: "WOOD",
        quality: "normal",
        locations: {
            "Lymhurst": { sellPrice: 120, buyPrice: 95, quantity: 15000 },
            "Bridgewatch": { sellPrice: 115, buyPrice: 90, quantity: 12000 },
            "Martlock": { sellPrice: 125, buyPrice: 100, quantity: 8000 },
            "Thetford": { sellPrice: 118, buyPrice: 92, quantity: 11000 },
            "Fort Sterling": { sellPrice: 122, buyPrice: 97, quantity: 9000 },
            "Caerleon": { sellPrice: 135, buyPrice: 110, quantity: 5000 }
        }
    },
    {
        id: 2,
        name: "T5_WOOD",
        displayName: "Кедровое бревно",
        tier: 5,
        type: "Resource",
        category: "WOOD",
        quality: "good",
        locations: {
            "Lymhurst": { sellPrice: 250, buyPrice: 210, quantity: 8000 },
            "Bridgewatch": { sellPrice: 245, buyPrice: 205, quantity: 6000 },
            "Martlock": { sellPrice: 260, buyPrice: 220, quantity: 4500 },
            "Thetford": { sellPrice: 240, buyPrice: 200, quantity: 7000 },
            "Fort Sterling": { sellPrice: 255, buyPrice: 215, quantity: 5500 },
            "Caerleon": { sellPrice: 280, buyPrice: 240, quantity: 3000 }
        }
    },
    {
        id: 3,
        name: "T6_WOOD",
        displayName: "Буковое бревно",
        tier: 6,
        type: "Resource",
        category: "WOOD",
        quality: "excellent",
        locations: {
            "Lymhurst": { sellPrice: 450, buyPrice: 380, quantity: 3000 },
            "Bridgewatch": { sellPrice: 445, buyPrice: 375, quantity: 2500 },
            "Martlock": { sellPrice: 460, buyPrice: 390, quantity: 1800 },
            "Thetford": { sellPrice: 440, buyPrice: 370, quantity: 2200 },
            "Fort Sterling": { sellPrice: 455, buyPrice: 385, quantity: 2000 },
            "Caerleon": { sellPrice: 480, buyPrice: 410, quantity: 1200 }
        }
    },
    {
        id: 4,
        name: "T4_ORE",
        displayName: "Железная руда",
        tier: 4,
        type: "Resource",
        category: "ORE",
        quality: "normal",
        locations: {
            "Lymhurst": { sellPrice: 110, buyPrice: 85, quantity: 13000 },
            "Bridgewatch": { sellPrice: 105, buyPrice: 80, quantity: 10000 },
            "Martlock": { sellPrice: 115, buyPrice: 90, quantity: 7500 },
            "Thetford": { sellPrice: 108, buyPrice: 83, quantity: 9500 },
            "Fort Sterling": { sellPrice: 112, buyPrice: 87, quantity: 8500 },
            "Caerleon": { sellPrice: 125, buyPrice: 100, quantity: 4000 }
        }
    },
    {
        id: 5,
        name: "T5_ORE",
        displayName: "Титановая руда",
        tier: 5,
        type: "Resource",
        category: "ORE",
        quality: "good",
        locations: {
            "Lymhurst": { sellPrice: 280, buyPrice: 230, quantity: 6000 },
            "Bridgewatch": { sellPrice: 275, buyPrice: 225, quantity: 5000 },
            "Martlock": { sellPrice: 290, buyPrice: 240, quantity: 3500 },
            "Thetford": { sellPrice: 270, buyPrice: 220, quantity: 4500 },
            "Fort Sterling": { sellPrice: 285, buyPrice: 235, quantity: 4000 },
            "Caerleon": { sellPrice: 310, buyPrice: 260, quantity: 2000 }
        }
    },
    {
        id: 6,
        name: "T6_2H_BOW",
        displayName: "Длинный лук из змеиного дерева",
        tier: 6,
        type: "Weapon",
        category: "BOW",
        quality: "excellent",
        locations: {
            "Lymhurst": { sellPrice: 45000, buyPrice: 38000, quantity: 15 },
            "Bridgewatch": { sellPrice: 44500, buyPrice: 37500, quantity: 12 },
            "Martlock": { sellPrice: 46000, buyPrice: 39000, quantity: 8 },
            "Thetford": { sellPrice: 44000, buyPrice: 37000, quantity: 10 },
            "Fort Sterling": { sellPrice: 45500, buyPrice: 38500, quantity: 9 },
            "Caerleon": { sellPrice: 48000, buyPrice: 41000, quantity: 5 }
        }
    },
    {
        id: 7,
        name: "T7_2H_BOW",
        displayName: "Лук из призрачного дерева",
        tier: 7,
        type: "Weapon",
        category: "BOW",
        quality: "outstanding",
        locations: {
            "Lymhurst": { sellPrice: 125000, buyPrice: 105000, quantity: 8 },
            "Bridgewatch": { sellPrice: 124000, buyPrice: 104000, quantity: 6 },
            "Martlock": { sellPrice: 126000, buyPrice: 106000, quantity: 4 },
            "Thetford": { sellPrice: 123000, buyPrice: 103000, quantity: 5 },
            "Fort Sterling": { sellPrice: 125500, buyPrice: 105500, quantity: 4 },
            "Caerleon": { sellPrice: 128000, buyPrice: 108000, quantity: 2 }
        }
    },
    {
        id: 8,
        name: "T5_ARMOR_PLATE",
        displayName: "Пластинчатый нагрудник",
        tier: 5,
        type: "Armor",
        category: "PLATE",
        quality: "good",
        locations: {
            "Lymhurst": { sellPrice: 28000, buyPrice: 23000, quantity: 25 },
            "Bridgewatch": { sellPrice: 27500, buyPrice: 22500, quantity: 20 },
            "Martlock": { sellPrice: 29000, buyPrice: 24000, quantity: 15 },
            "Thetford": { sellPrice: 27000, buyPrice: 22000, quantity: 18 },
            "Fort Sterling": { sellPrice: 28500, buyPrice: 23500, quantity: 16 },
            "Caerleon": { sellPrice: 31000, buyPrice: 26000, quantity: 8 }
        }
    },
    {
        id: 9,
        name: "T6_ARMOR_PLATE",
        displayName: "Усиленный пластинчатый нагрудник",
        tier: 6,
        type: "Armor",
        category: "PLATE",
        quality: "excellent",
        locations: {
            "Lymhurst": { sellPrice: 65000, buyPrice: 55000, quantity: 12 },
            "Bridgewatch": { sellPrice: 64500, buyPrice: 54500, quantity: 10 },
            "Martlock": { sellPrice: 66000, buyPrice: 56000, quantity: 7 },
            "Thetford": { sellPrice: 64000, buyPrice: 54000, quantity: 9 },
            "Fort Sterling": { sellPrice: 65500, buyPrice: 55500, quantity: 8 },
            "Caerleon": { sellPrice: 68000, buyPrice: 58000, quantity: 4 }
        }
    },
    {
        id: 10,
        name: "T8_ARMOR_PLATE",
        displayName: "Доспех из закаленной стали",
        tier: 8,
        type: "Armor",
        category: "PLATE",
        quality: "outstanding",
        locations: {
            "Lymhurst": { sellPrice: 185000, buyPrice: 155000, quantity: 5 },
            "Bridgewatch": { sellPrice: 184000, buyPrice: 154000, quantity: 4 },
            "Martlock": { sellPrice: 186000, buyPrice: 156000, quantity: 3 },
            "Thetford": { sellPrice: 183000, buyPrice: 153000, quantity: 4 },
            "Fort Sterling": { sellPrice: 185500, buyPrice: 155500, quantity: 3 },
            "Caerleon": { sellPrice: 188000, buyPrice: 158000, quantity: 2 }
        }
    },
    {
        id: 11,
        name: "T4_HIDE",
        displayName: "Грубая кожа",
        tier: 4,
        type: "Resource",
        category: "HIDE",
        quality: "normal",
        locations: {
            "Lymhurst": { sellPrice: 130, buyPrice: 105, quantity: 11000 },
            "Bridgewatch": { sellPrice: 125, buyPrice: 100, quantity: 9000 },
            "Martlock": { sellPrice: 135, buyPrice: 110, quantity: 6500 },
            "Thetford": { sellPrice: 128, buyPrice: 103, quantity: 8500 },
            "Fort Sterling": { sellPrice: 132, buyPrice: 107, quantity: 7500 },
            "Caerleon": { sellPrice: 145, buyPrice: 120, quantity: 3500 }
        }
    },
    {
        id: 12,
        name: "T5_HIDE",
        displayName: "Толстая кожа",
        tier: 5,
        type: "Resource",
        category: "HIDE",
        quality: "good",
        locations: {
            "Lymhurst": { sellPrice: 320, buyPrice: 270, quantity: 5000 },
            "Bridgewatch": { sellPrice: 315, buyPrice: 265, quantity: 4000 },
            "Martlock": { sellPrice: 330, buyPrice: 280, quantity: 3000 },
            "Thetford": { sellPrice: 310, buyPrice: 260, quantity: 3500 },
            "Fort Sterling": { sellPrice: 325, buyPrice: 275, quantity: 3200 },
            "Caerleon": { sellPrice: 350, buyPrice: 300, quantity: 1500 }
        }
    },
    {
        id: 13,
        name: "T4_2H_AXE",
        displayName: "Двуручный боевой топор",
        tier: 4,
        type: "Weapon",
        category: "AXE",
        quality: "normal",
        locations: {
            "Lymhurst": { sellPrice: 8500, buyPrice: 7000, quantity: 45 },
            "Bridgewatch": { sellPrice: 8450, buyPrice: 6950, quantity: 38 },
            "Martlock": { sellPrice: 8600, buyPrice: 7100, quantity: 25 },
            "Thetford": { sellPrice: 8400, buyPrice: 6900, quantity: 32 },
            "Fort Sterling": { sellPrice: 8550, buyPrice: 7050, quantity: 28 },
            "Caerleon": { sellPrice: 8800, buyPrice: 7300, quantity: 15 }
        }
    },
    {
        id: 14,
        name: "T7_2H_AXE",
        displayName: "Гигантский топор разрушения",
        tier: 7,
        type: "Weapon",
        category: "AXE",
        quality: "outstanding",
        locations: {
            "Lymhurst": { sellPrice: 95000, buyPrice: 80000, quantity: 8 },
            "Bridgewatch": { sellPrice: 94500, buyPrice: 79500, quantity: 6 },
            "Martlock": { sellPrice: 96000, buyPrice: 81000, quantity: 4 },
            "Thetford": { sellPrice: 94000, buyPrice: 79000, quantity: 5 },
            "Fort Sterling": { sellPrice: 95500, buyPrice: 80500, quantity: 4 },
            "Caerleon": { sellPrice: 98000, buyPrice: 83000, quantity: 2 }
        }
    },
    {
        id: 15,
        name: "T8_2H_STAFF",
        displayName: "Посох великого архимага",
        tier: 8,
        type: "Weapon",
        category: "STAFF",
        quality: "outstanding",
        locations: {
            "Lymhurst": { sellPrice: 220000, buyPrice: 185000, quantity: 3 },
            "Bridgewatch": { sellPrice: 219000, buyPrice: 184000, quantity: 2 },
            "Martlock": { sellPrice: 221000, buyPrice: 186000, quantity: 2 },
            "Thetford": { sellPrice: 218000, buyPrice: 183000, quantity: 2 },
            "Fort Sterling": { sellPrice: 220500, buyPrice: 185500, quantity: 2 },
            "Caerleon": { sellPrice: 223000, buyPrice: 188000, quantity: 1 }
        }
    }
];

// Функция для получения данных с фильтрацией
function getMarketData(filters = {}) {
    let data = [...mockMarketData];
    
    // Фильтрация по названию
    if (filters.search) {
        const searchTerm = filters.search.toLowerCase();
        data = data.filter(item => 
            item.displayName.toLowerCase().includes(searchTerm) ||
            item.name.toLowerCase().includes(searchTerm)
        );
    }
    
    // Фильтрация по городу
    if (filters.city) {
        data = data.map(item => {
            const cityData = item.locations[filters.city];
            if (cityData) {
                return {
                    ...item,
                    locations: { [filters.city]: cityData }
                };
            }
            return null;
        }).filter(Boolean);
    }
    
    // Фильтрация по тиру
    if (filters.tier) {
        data = data.filter(item => item.tier.toString() === filters.tier);
    }
    
    // Фильтрация по качеству
    if (filters.quality) {
        data = data.filter(item => item.quality === filters.quality);
    }
    
    return data;
}