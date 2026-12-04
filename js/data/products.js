export const products = [
    {
        id: "core-tee",
        name: "Camiseta Core Performance",
        category: "masculino",
        type: "Camisetas",
        description: "Preto · Dry fit",
        details: "Camiseta leve com tecido de secagem rápida, toque macio e modelagem atlética para acompanhar treinos intensos.",
        price: 129.90,
        image: "https://images.unsplash.com/photo-1584865288642-42078afe6942?auto=format&fit=crop&w=900&q=85",
        tag: "MAIS VENDIDO",
        sizes: ["P", "M", "G", "GG"],
        color: "Preto"
    },
    {
        id: "sculpt-legging",
        name: "Legging Sculpt Move",
        category: "feminino",
        type: "Leggings",
        description: "Preto · Alta compressão",
        details: "Legging de cintura alta com compressão confortável e elasticidade para liberdade de movimento.",
        price: 189.90,
        image: "https://images.unsplash.com/photo-1506629905607-d9e7b7b6f3e8?auto=format&fit=crop&w=900&q=85",
        tag: "NOVO",
        sizes: ["PP", "P", "M", "G"],
        color: "Preto"
    },
    {
        id: "essential-hoodie",
        name: "Moletom Essential",
        category: "masculino",
        type: "Moletons",
        description: "Grafite · Conforto premium",
        details: "Camada versátil para aquecimento e pós-treino, com interior macio e visual minimalista.",
        price: 219.90,
        image: "https://images.unsplash.com/photo-1556821840-3a63f95609a7?auto=format&fit=crop&w=900&q=85",
        tag: "",
        sizes: ["P", "M", "G", "GG"],
        color: "Grafite"
    },
    {
        id: "train-tank",
        name: "Regata Train Hard",
        category: "feminino",
        type: "Tops e regatas",
        description: "Off-white · Leveza total",
        details: "Regata respirável com caimento leve para treinar com conforto e confiança.",
        price: 99.90,
        image: "https://images.unsplash.com/photo-1517838277536-fc1f6d4b7c5a?auto=format&fit=crop&w=900&q=85",
        tag: "EDIÇÃO LUMBRA",
        sizes: ["PP", "P", "M", "G"],
        color: "Off-white"
    },
    {
        id: "training-short",
        name: "Short Training Flex",
        category: "masculino",
        type: "Shorts",
        description: "Preto · Mobilidade",
        details: "Short funcional para musculação e cardio, com tecido flexível e acabamento resistente.",
        price: 149.90,
        image: "https://images.unsplash.com/photo-1517836357463-d25dfeac3438?auto=format&fit=crop&w=900&q=85",
        tag: "",
        sizes: ["P", "M", "G", "GG"],
        color: "Preto"
    },
    {
        id: "move-top",
        name: "Top Move Support",
        category: "feminino",
        type: "Tops e regatas",
        description: "Preto · Sustentação média",
        details: "Top de sustentação média, pensado para combinar conforto, firmeza e liberdade de movimento.",
        price: 119.90,
        image: "https://images.unsplash.com/photo-1546483875-ad9014c88eba?auto=format&fit=crop&w=900&q=85",
        tag: "NOVO",
        sizes: ["PP", "P", "M", "G"],
        color: "Preto"
    },
    {
        id: "oversized-tee",
        name: "Camiseta Oversized Lift",
        category: "masculino",
        type: "Camisetas",
        description: "Areia · Algodão premium",
        details: "Camiseta oversized de visual urbano, ideal para aquecimento, descanso e rotina.",
        price: 139.90,
        image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&w=900&q=85",
        tag: "",
        sizes: ["P", "M", "G", "GG"],
        color: "Areia"
    },
    {
        id: "tempo-shorts",
        name: "Short Tempo Run",
        category: "feminino",
        type: "Shorts",
        description: "Preto · Leve e flexível",
        details: "Short leve para corrida e treino funcional, com caimento que acompanha o movimento.",
        price: 139.90,
        image: "https://images.unsplash.com/photo-1503342217505-b0a15ec3261c?auto=format&fit=crop&w=900&q=85",
        tag: "",
        sizes: ["PP", "P", "M", "G"],
        color: "Preto"
    },
    {
        id: "zip-jacket",
        name: "Jaqueta Warm Up",
        category: "masculino",
        type: "Jaquetas",
        description: "Preto · Camada leve",
        details: "Jaqueta esportiva para aquecimento e deslocamento, com design limpo e funcional.",
        price: 249.90,
        image: "https://images.unsplash.com/photo-1551028719-00167b16eac5?auto=format&fit=crop&w=900&q=85",
        tag: "NOVO",
        sizes: ["P", "M", "G", "GG"],
        color: "Preto"
    },
    {
        id: "seamless-set",
        name: "Conjunto Seamless",
        category: "feminino",
        type: "Conjuntos",
        description: "Oliva · Textura sem costura",
        details: "Conjunto coordenado com textura suave e elasticidade para uma experiência confortável no treino.",
        price: 279.90,
        image: "https://images.unsplash.com/photo-1518611012118-696072aa579a?auto=format&fit=crop&w=900&q=85",
        tag: "DESTAQUE",
        sizes: ["PP", "P", "M", "G"],
        color: "Oliva"
    }
];

export const formatPrice = value =>
    new Intl.NumberFormat("pt-BR", {
        style: "currency",
        currency: "BRL"
    }).format(value);
