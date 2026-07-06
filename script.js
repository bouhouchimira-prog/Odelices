const menuItems = [
    {
        "id":  "pizza-marguerita",
        "name":  "Marguerita",
        "category":  "pizza",
        "description":  "Tomate, mozzarella, olives, basilic.",
        "price":  9,
        "priceLabel":  "9,00€ / 14,00€",
        "image":  "assets/pizza marguerita.png",
        "nonOrderable":  false
    },
    {
        "id":  "pizza-reine",
        "name":  "Reine",
        "category":  "pizza",
        "description":  "Tomate, mozzarella, jambon de dinde, champignons.",
        "price":  11,
        "priceLabel":  "11,00€ / 16,00€",
        "image":  "assets/Pizza reine.png",
        "nonOrderable":  false
    },
    {
        "id":  "pizza-napolitaine",
        "name":  "Napolitaine",
        "category":  "pizza",
        "description":  "Tomate, mozzarella, anchois, câpres, olives.",
        "price":  11.5,
        "priceLabel":  "11,50€ / 16,50€",
        "image":  "assets/Napolitaine.png",
        "nonOrderable":  false
    },
    {
        "id":  "pizza-4-saisons",
        "name":  "4 Saisons",
        "category":  "pizza",
        "description":  "Tomate, mozzarella, jambon de dinde, champignons, artichauts, poivrons.",
        "price":  12,
        "priceLabel":  "12,00€ / 17,00€",
        "image":  "assets/pizza 4 saisons.png",
        "nonOrderable":  false
    },
    {
        "id":  "pizza-calzone",
        "name":  "Calzone",
        "category":  "pizza",
        "description":  "Chausson. Tomate, mozzarella, jambon de dinde, œuf. Taille unique.",
        "price":  11.5,
        "priceLabel":  "11,50€",
        "image":  "assets/Pizza calzone.png",
        "nonOrderable":  false
    },
    {
        "id":  "pizza-orientale",
        "name":  "L\u0027Orientale",
        "category":  "pizza",
        "description":  "Tomate, mozzarella, merguez, poivrons, œuf.",
        "price":  12,
        "priceLabel":  "12,00€ / 17,00€",
        "image":  "assets/L'orientale.png",
        "nonOrderable":  false
    },
    {
        "id":  "pizza-bolognaise",
        "name":  "Bolognaise",
        "category":  "pizza",
        "description":  "Tomate, mozzarella, viande hachée, oignons, olives.",
        "price":  12,
        "priceLabel":  "12,00€ / 17,00€",
        "image":  "assets/Bolognaise.png",
        "nonOrderable":  false
    },
    {
        "id":  "pizza-pepperoni",
        "name":  "La Pepperoni",
        "category":  "pizza",
        "description":  "Tomate, mozzarella, double dose de pepperoni (salami bœuf).",
        "price":  11.5,
        "priceLabel":  "11,50€ / 16,50€",
        "image":  "assets/La Pepperoni.png",
        "nonOrderable":  false
    },
    {
        "id":  "pizza-texas",
        "name":  "La Texas",
        "category":  "pizza",
        "description":  "Tomate, mozzarella, viande hachée, poulet.",
        "price":  12.5,
        "priceLabel":  "12,50€ / 17,50€",
        "image":  "assets/La Texas.png",
        "nonOrderable":  false
    },
    {
        "id":  "pizza-odelices",
        "name":  "O\u0027délices",
        "category":  "pizza",
        "description":  "Tomate, mozzarella, kebab, merguez, viande hachée, sauce blanche.",
        "price":  13.5,
        "priceLabel":  "13,50€ / 18,50€",
        "image":  "assets/pizza O'délices.png",
        "nonOrderable":  false
    },
    {
        "id":  "pizza-4-fromages",
        "name":  "4 Fromages",
        "category":  "pizza",
        "description":  "Crème fraîche, mozzarella, chèvre, gorgonzola, emmental.",
        "price":  12.5,
        "priceLabel":  "12,50€ / 17,50€",
        "image":  "assets/4 Fromages.png",
        "nonOrderable":  false
    },
    {
        "id":  "pizza-boursin",
        "name":  "La Boursin",
        "category":  "pizza",
        "description":  "Crème fraîche, mozzarella, viande hachée, boursin, oignons.",
        "price":  12.5,
        "priceLabel":  "12,50€ / 17,50€",
        "image":  "assets/pizza boursin.png",
        "nonOrderable":  false
    },
    {
        "id":  "pizza-fermiere",
        "name":  "La Fermière",
        "category":  "pizza",
        "description":  "Crème fraîche, mozzarella, poulet, pommes de terre, champignons.",
        "price":  12,
        "priceLabel":  "12,00€ / 17,00€",
        "image":  "assets/La Fermière.png",
        "nonOrderable":  false
    },
    {
        "id":  "pizza-chevre-miel",
        "name":  "La Chèvre-Miel",
        "category":  "pizza",
        "description":  "Crème fraîche, mozzarella, chèvre, miel, cerneaux de noix.",
        "price":  12,
        "priceLabel":  "12,00€ / 17,00€",
        "image":  "assets/La Chèvre-Miel.png",
        "nonOrderable":  false
    },
    {
        "id":  "pizza-norvegienne",
        "name":  "La Norvégienne",
        "category":  "pizza",
        "description":  "Crème fraîche, mozzarella, saumon fumé, aneth, citron.",
        "price":  0,
        "priceLabel":  "Prix sur place",
        "image":  "assets/pizza norvégienne.png",
        "nonOrderable":  true
    },
    {
        "id":  "pizza-pecheur",
        "name":  "Pizza Pêcheur",
        "category":  "pizza",
        "description":  "Thon, œuf, olives.",
        "price":  0,
        "priceLabel":  "Prix sur place",
        "image":  "assets/Pêcheur.png",
        "nonOrderable":  true
    },
    {
        "id":  "pizza-vegetarienne",
        "name":  "Pizza Végétarienne",
        "category":  "pizza",
        "description":  "Sauce tomate, fromage, poivrons, champignons, oignons, olives.",
        "price":  0,
        "priceLabel":  "Prix sur place",
        "image":  "assets/Végétarienne.png",
        "nonOrderable":  true
    },
    {
        "id":  "pizza-napoli",
        "name":  "Pizza Napoli",
        "category":  "pizza",
        "description":  "Sauce tomate, anchois, olives, sans fromage.",
        "price":  0,
        "priceLabel":  "Prix sur place",
        "image":  "assets/Napoli.png",
        "nonOrderable":  true
    },
    {
        "id":  "pizza-parisienne",
        "name":  "Parisienne",
        "category":  "pizza",
        "description":  "Crème fraîche, mozzarella, jambon, champignons, œuf.",
        "price":  0,
        "priceLabel":  "Prix sur place",
        "image":  "assets/Parisienne.png",
        "nonOrderable":  true
    },
    {
        "id":  "pizza-tartiflette",
        "name":  "Tartiflette",
        "category":  "pizza",
        "description":  "Crème fraîche, mozzarella, lardons, pommes de terre.",
        "price":  0,
        "priceLabel":  "Prix sur place",
        "image":  "assets/Tartiflette.png",
        "nonOrderable":  true
    },
    {
        "id":  "pizza-buffalo",
        "name":  "Buffalo",
        "category":  "pizza",
        "description":  "Tomate, sauce barbecue, mozzarella, viande hachée, merguez, pommes de terre.",
        "price":  0,
        "priceLabel":  "Prix sur place",
        "image":  "assets/Buffalo.png",
        "nonOrderable":  true
    },
    {
        "id":  "pizza-options",
        "name":  "Options pizzas",
        "category":  "pizza",
        "description":  "Bordure fromage +2,50€. Ingrédient supplémentaire +1,50€.",
        "price":  0,
        "priceLabel":  "Suppléments",
        "image":  "https://images.unsplash.com/photo-1604382354936-07c5d9983bd3?auto=format&fit=crop&w=900&q=80",
        "nonOrderable":  true
    },
    {
        "id":  "burger-cheese",
        "name":  "Le Cheese",
        "category":  "burger",
        "description":  "Steak, cheddar.",
        "price":  7.5,
        "priceLabel":  "7,50€",
        "image":  "assets/burger-cheese-ai.png",
        "nonOrderable":  false
    },
    {
        "id":  "burger-double-cheese",
        "name":  "Double Cheese",
        "category":  "burger",
        "description":  "2 steaks, 2 cheddars.",
        "price":  8.5,
        "priceLabel":  "8,50€",
        "image":  "assets/burger-double-cheese-ai.png",
        "nonOrderable":  false
    },
    {
        "id":  "burger-triple-cheese",
        "name":  "Triple Cheese",
        "category":  "burger",
        "description":  "3 steaks, 3 cheddars.",
        "price":  9.5,
        "priceLabel":  "9,50€",
        "image":  "assets/burger-triple-cheese-ai.png",
        "nonOrderable":  false
    },
    {
        "id":  "burger-double-bacon",
        "name":  "Double Bacon",
        "category":  "burger",
        "description":  "2 steaks, cheddar, bacon de bœuf.",
        "price":  9.5,
        "priceLabel":  "9,50€",
        "image":  "assets/burger-double-bacon-ai.png",
        "nonOrderable":  false
    },
    {
        "id":  "burger-big-odelices",
        "name":  "Big O\u0027Délices",
        "category":  "burger",
        "description":  "Façon Big Mac : 2 steaks, galette pomme de terre, œuf, jambon.",
        "price":  10,
        "priceLabel":  "10,00€",
        "image":  "assets/burger-big-odelices-ai.png",
        "nonOrderable":  false
    },
    {
        "id":  "burger-giant-max",
        "name":  "Giant Max",
        "category":  "burger",
        "description":  "Steak large 180g, cheddar.",
        "price":  10,
        "priceLabel":  "10,00€",
        "image":  "assets/burger-giant-max-ai.png",
        "nonOrderable":  false
    },
    {
        "id":  "burger-royal-cheese",
        "name":  "Royal Cheese",
        "category":  "burger",
        "description":  "Steak 180g, tranche de cheddar XXL, jambon.",
        "price":  10.5,
        "priceLabel":  "10,50€",
        "image":  "assets/burger-royal-cheese-ai.png",
        "nonOrderable":  false
    },
    {
        "id":  "burger-tower",
        "name":  "Tower Burger",
        "category":  "burger",
        "description":  "Poulet pané, galette de pomme de terre, cheddar.",
        "price":  8.5,
        "priceLabel":  "8,50€",
        "image":  "assets/burger-tower-ai.png",
        "nonOrderable":  false
    },
    {
        "id":  "burger-chicken-deluxe",
        "name":  "Chicken Deluxe",
        "category":  "burger",
        "description":  "Filet de poulet croustillant, salade.",
        "price":  9,
        "priceLabel":  "9,00€",
        "image":  "assets/burger-chicken-deluxe-ai.png",
        "nonOrderable":  false
    },
    {
        "id":  "burger-chicken-beef",
        "name":  "Chicken-Beef",
        "category":  "burger",
        "description":  "Steak 90g, poulet pané, double fromage.",
        "price":  9,
        "priceLabel":  "9,00€",
        "image":  "assets/burger-chicken-beef-ai.png",
        "nonOrderable":  false
    },
    {
        "id":  "burger-fish",
        "name":  "Fish",
        "category":  "burger",
        "description":  "Poisson pané, cheddar fondu.",
        "price":  7.5,
        "priceLabel":  "7,50€",
        "image":  "assets/burger-fish-ai.png",
        "nonOrderable":  false
    },
    {
        "id":  "burger-chevre-miel",
        "name":  "Le Chèvre-Miel",
        "category":  "burger",
        "description":  "Steak 90g, palet de chèvre fondu, miel.",
        "price":  9.5,
        "priceLabel":  "9,50€",
        "image":  "assets/burger-chevre-miel-ai.png",
        "nonOrderable":  false
    },
    {
        "id":  "burger-supplements",
        "name":  "Suppléments burgers",
        "category":  "burger",
        "description":  "Œuf +1€, bacon +1€, sauce fromagère maison +1,50€, double fromage +0,80€.",
        "price":  0,
        "priceLabel":  "Suppléments",
        "image":  "https://images.unsplash.com/photo-1550547660-d9450f859349?auto=format\u0026fit=crop\u0026w=900\u0026q=80",
        "nonOrderable":  true
    },
    {
        "id":  "tacos-m",
        "name":  "Tacos M",
        "category":  "tacos",
        "description":  "1 viande au choix, frites, boisson 33 cl. Sans boisson : -1€.",
        "price":  9,
        "priceLabel":  "9,00€",
        "image":  "https://images.unsplash.com/photo-1633321702518-7feccafb94d5?auto=format\u0026fit=crop\u0026w=900\u0026q=80",
        "nonOrderable":  false
    },
    {
        "id":  "tacos-l",
        "name":  "Tacos L",
        "category":  "tacos",
        "description":  "2 viandes au choix, frites, boisson 33 cl. Sans boisson : -1€.",
        "price":  10,
        "priceLabel":  "10,00€",
        "image":  "https://images.unsplash.com/photo-1633321702518-7feccafb94d5?auto=format\u0026fit=crop\u0026w=900\u0026q=80",
        "nonOrderable":  false
    },
    {
        "id":  "tacos-xl",
        "name":  "Tacos XL",
        "category":  "tacos",
        "description":  "3 viandes au choix, frites, boisson 33 cl. Sans boisson : -1€.",
        "price":  11.5,
        "priceLabel":  "11,50€",
        "image":  "https://images.unsplash.com/photo-1633321702518-7feccafb94d5?auto=format\u0026fit=crop\u0026w=900\u0026q=80",
        "nonOrderable":  false
    },
    {
        "id":  "tacos-giga",
        "name":  "Le Giga Tacos XXL",
        "category":  "tacos",
        "description":  "4 viandes au choix, frites, boisson 33 cl. Sans boisson : -1€.",
        "price":  12.5,
        "priceLabel":  "12,50€",
        "image":  "https://images.unsplash.com/photo-1633321702518-7feccafb94d5?auto=format\u0026fit=crop\u0026w=900\u0026q=80",
        "nonOrderable":  false
    },
    {
        "id":  "tacos-info",
        "name":  "Viandes \u0026 gratiné",
        "category":  "tacos",
        "description":  "Viandes : kebab, poulet, viande hachée, merguez, cordon bleu, tenders. Tacos gratiné +1€.",
        "price":  0,
        "priceLabel":  "Infos",
        "image":  "https://images.unsplash.com/photo-1633321702518-7feccafb94d5?auto=format\u0026fit=crop\u0026w=900\u0026q=80",
        "nonOrderable":  true
    },
    {
        "id":  "sandwich-kebab",
        "name":  "Le Kebab",
        "category":  "sandwich",
        "description":  "Pain maison ou galette. Tous nos sandwichs sont composés avec fromage.  Menu boisson +1€.",
        "price":  7.5,
        "priceLabel":  "7,50€",
        "image":  "https://images.unsplash.com/photo-1528735602780-2552fd46c7af?auto=format\u0026fit=crop\u0026w=900\u0026q=80",
        "nonOrderable":  false
    },
    {
        "id":  "sandwich-escalope",
        "name":  "Escalope",
        "category":  "sandwich",
        "description":  "Pain maison ou galette. Tous nos sandwichs sont composés avec fromage.  Menu boisson +1€.",
        "price":  7.5,
        "priceLabel":  "7,50€",
        "image":  "https://images.unsplash.com/photo-1528735602780-2552fd46c7af?auto=format\u0026fit=crop\u0026w=900\u0026q=80",
        "nonOrderable":  false
    },
    {
        "id":  "sandwich-steak",
        "name":  "Steak",
        "category":  "sandwich",
        "description":  "Pain maison ou galette. Tous nos sandwichs sont composés avec fromage.  Menu boisson +1€.",
        "price":  7.5,
        "priceLabel":  "7,50€",
        "image":  "https://images.unsplash.com/photo-1528735602780-2552fd46c7af?auto=format\u0026fit=crop\u0026w=900\u0026q=80",
        "nonOrderable":  false
    },
    {
        "id":  "sandwich-merguez",
        "name":  "Merguez",
        "category":  "sandwich",
        "description":  "Pain maison ou galette. Tous nos sandwichs sont composés avec fromage.  Menu boisson +1€.",
        "price":  7.5,
        "priceLabel":  "7,50€",
        "image":  "https://images.unsplash.com/photo-1528735602780-2552fd46c7af?auto=format\u0026fit=crop\u0026w=900\u0026q=80",
        "nonOrderable":  false
    },
    {
        "id":  "sandwich-mexicain",
        "name":  "Mexicain",
        "category":  "sandwich",
        "description":  "Pain maison ou galette. Tous nos sandwichs sont composés avec fromage. Viande au choix mixée avec poivrons, champignons et oignon grillé. Menu boisson +1€.",
        "price":  8,
        "priceLabel":  "8,00€",
        "image":  "https://images.unsplash.com/photo-1528735602780-2552fd46c7af?auto=format\u0026fit=crop\u0026w=900\u0026q=80",
        "nonOrderable":  false
    },
    {
        "id":  "sandwich-tenders",
        "name":  "Tenders",
        "category":  "sandwich",
        "description":  "Pain maison ou galette. Tous nos sandwichs sont composés avec fromage.  Menu boisson +1€.",
        "price":  8,
        "priceLabel":  "8,00€",
        "image":  "https://images.unsplash.com/photo-1528735602780-2552fd46c7af?auto=format\u0026fit=crop\u0026w=900\u0026q=80",
        "nonOrderable":  false
    },
    {
        "id":  "sandwich-phenomene",
        "name":  "Phénomène",
        "category":  "sandwich",
        "description":  "Pain maison ou galette. Tous nos sandwichs sont composés avec fromage. 4 steaks, jambon, fromages. Menu boisson +1€.",
        "price":  8.5,
        "priceLabel":  "8,50€",
        "image":  "https://images.unsplash.com/photo-1528735602780-2552fd46c7af?auto=format\u0026fit=crop\u0026w=900\u0026q=80",
        "nonOrderable":  false
    },
    {
        "id":  "sandwich-raclette",
        "name":  "Raclette",
        "category":  "sandwich",
        "description":  "Pain maison ou galette. Tous nos sandwichs sont composés avec fromage. 2 steaks, lardon, fromage raclette. Menu boisson +1€.",
        "price":  8.5,
        "priceLabel":  "8,50€",
        "image":  "https://images.unsplash.com/photo-1528735602780-2552fd46c7af?auto=format\u0026fit=crop\u0026w=900\u0026q=80",
        "nonOrderable":  false
    },
    {
        "id":  "sandwich-falafel",
        "name":  "Falafel",
        "category":  "sandwich",
        "description":  "Pain maison ou galette. Tous nos sandwichs sont composés avec fromage.  Menu boisson +1€.",
        "price":  8,
        "priceLabel":  "8,00€",
        "image":  "https://images.unsplash.com/photo-1528735602780-2552fd46c7af?auto=format\u0026fit=crop\u0026w=900\u0026q=80",
        "nonOrderable":  false
    },
    {
        "id":  "sandwich-swisse",
        "name":  "Swisse",
        "category":  "sandwich",
        "description":  "Pain maison ou galette. Tous nos sandwichs sont composés avec fromage. Escalope, Boursin, fromage râpé. Menu boisson +1€.",
        "price":  7.9,
        "priceLabel":  "7,90€",
        "image":  "https://images.unsplash.com/photo-1528735602780-2552fd46c7af?auto=format\u0026fit=crop\u0026w=900\u0026q=80",
        "nonOrderable":  false
    },
    {
        "id":  "sandwich-chevrizo",
        "name":  "Chev\u0027Rizo",
        "category":  "sandwich",
        "description":  "Pain maison ou galette. Tous nos sandwichs sont composés avec fromage. Deux steaks, chèvre, chorizo. Menu boisson +1€.",
        "price":  7.9,
        "priceLabel":  "7,90€",
        "image":  "https://images.unsplash.com/photo-1528735602780-2552fd46c7af?auto=format\u0026fit=crop\u0026w=900\u0026q=80",
        "nonOrderable":  false
    },
    {
        "id":  "sandwich-delices-3",
        "name":  "Délices 3",
        "category":  "sandwich",
        "description":  "Pain maison ou galette. Tous nos sandwichs sont composés avec fromage. 3 steaks, œuf, fromages. Menu boisson +1€.",
        "price":  7.9,
        "priceLabel":  "7,90€",
        "image":  "https://images.unsplash.com/photo-1528735602780-2552fd46c7af?auto=format\u0026fit=crop\u0026w=900\u0026q=80",
        "nonOrderable":  false
    },
    {
        "id":  "sandwich-chicken-curry",
        "name":  "Le Chicken Curry",
        "category":  "sandwich",
        "description":  "Pain maison ou galette. Tous nos sandwichs sont composés avec fromage.  Menu boisson +1€.",
        "price":  7.5,
        "priceLabel":  "7,50€",
        "image":  "https://images.unsplash.com/photo-1528735602780-2552fd46c7af?auto=format\u0026fit=crop\u0026w=900\u0026q=80",
        "nonOrderable":  false
    },
    {
        "id":  "sandwich-boursin-chicken",
        "name":  "Le Boursin Chicken",
        "category":  "sandwich",
        "description":  "Pain maison ou galette. Tous nos sandwichs sont composés avec fromage.  Menu boisson +1€.",
        "price":  7.5,
        "priceLabel":  "7,50€",
        "image":  "https://images.unsplash.com/photo-1528735602780-2552fd46c7af?auto=format\u0026fit=crop\u0026w=900\u0026q=80",
        "nonOrderable":  false
    },
    {
        "id":  "sandwich-mixte-odelices",
        "name":  "Le Mixte O\u0027Délices",
        "category":  "sandwich",
        "description":  "Pain maison ou galette. Tous nos sandwichs sont composés avec fromage. Deux viandes au choix. Menu boisson +1€.",
        "price":  8,
        "priceLabel":  "8,00€",
        "image":  "https://images.unsplash.com/photo-1528735602780-2552fd46c7af?auto=format\u0026fit=crop\u0026w=900\u0026q=80",
        "nonOrderable":  false
    },
    {
        "id":  "sandwich-steak-bacon",
        "name":  "Le Steak-Bacon",
        "category":  "sandwich",
        "description":  "Pain maison ou galette. Tous nos sandwichs sont composés avec fromage.  Menu boisson +1€.",
        "price":  7.5,
        "priceLabel":  "7,50€",
        "image":  "https://images.unsplash.com/photo-1528735602780-2552fd46c7af?auto=format\u0026fit=crop\u0026w=900\u0026q=80",
        "nonOrderable":  false
    },
    {
        "id":  "sandwich-kofta",
        "name":  "Le Kofta",
        "category":  "sandwich",
        "description":  "Pain maison ou galette. Tous nos sandwichs sont composés avec fromage.  Menu boisson +1€.",
        "price":  7.5,
        "priceLabel":  "7,50€",
        "image":  "https://images.unsplash.com/photo-1528735602780-2552fd46c7af?auto=format\u0026fit=crop\u0026w=900\u0026q=80",
        "nonOrderable":  false
    },
    {
        "id":  "sandwich-montagnard",
        "name":  "Montagnard",
        "category":  "sandwich",
        "description":  "Pain maison ou galette. Tous nos sandwichs sont composés avec fromage. Tenders, steak, galette pomme de terre. Menu boisson +1€.",
        "price":  10,
        "priceLabel":  "10,00€",
        "image":  "https://images.unsplash.com/photo-1528735602780-2552fd46c7af?auto=format\u0026fit=crop\u0026w=900\u0026q=80",
        "nonOrderable":  false
    },
    {
        "id":  "sandwich-royal",
        "name":  "Royal",
        "category":  "sandwich",
        "description":  "Pain maison ou galette. Tous nos sandwichs sont composés avec fromage. Kebab, fromage, œuf. Menu boisson +1€.",
        "price":  9,
        "priceLabel":  "9,00€",
        "image":  "https://images.unsplash.com/photo-1528735602780-2552fd46c7af?auto=format\u0026fit=crop\u0026w=900\u0026q=80",
        "nonOrderable":  false
    },
    {
        "id":  "sandwich-blinde",
        "name":  "Blindé",
        "category":  "sandwich",
        "description":  "Pain maison ou galette. Tous nos sandwichs sont composés avec fromage. 3 steaks, cordon bleu. Menu boisson +1€.",
        "price":  11,
        "priceLabel":  "11,00€",
        "image":  "https://images.unsplash.com/photo-1528735602780-2552fd46c7af?auto=format\u0026fit=crop\u0026w=900\u0026q=80",
        "nonOrderable":  false
    },
    {
        "id":  "plate-1-viande",
        "name":  "Assiette 1 viande",
        "category":  "plate",
        "description":  "Servie avec blé, salade composée et frites. Viandes : kebab, steak, escalope, merguez, chicken.",
        "price":  10,
        "priceLabel":  "10,00€",
        "image":  "https://images.unsplash.com/photo-1625398407796-82650a8c135f?auto=format\u0026fit=crop\u0026w=900\u0026q=80",
        "nonOrderable":  false
    },
    {
        "id":  "plate-2-viandes",
        "name":  "Assiette 2 viandes",
        "category":  "plate",
        "description":  "Servie avec blé, salade composée et frites.",
        "price":  11,
        "priceLabel":  "11,00€",
        "image":  "https://images.unsplash.com/photo-1625398407796-82650a8c135f?auto=format\u0026fit=crop\u0026w=900\u0026q=80",
        "nonOrderable":  false
    },
    {
        "id":  "plate-3-viandes",
        "name":  "Assiette 3 viandes",
        "category":  "plate",
        "description":  "Servie avec blé, salade composée et frites.",
        "price":  13,
        "priceLabel":  "13,00€",
        "image":  "https://images.unsplash.com/photo-1625398407796-82650a8c135f?auto=format\u0026fit=crop\u0026w=900\u0026q=80",
        "nonOrderable":  false
    },
    {
        "id":  "special-pizzawish",
        "name":  "Pizza\u0027Wish",
        "category":  "special",
        "description":  "Menu Pizza\u0027Wish.",
        "price":  9,
        "priceLabel":  "Menu 9,00€",
        "image":  "https://images.unsplash.com/photo-1604382354936-07c5d9983bd3?auto=format&fit=crop&w=900&q=80",
        "nonOrderable":  false
    },
    {
        "id":  "special-belinois",
        "name":  "Belinois",
        "category":  "special",
        "description":  "Viande kebab, aubergines fraîches, chou rouge, oignons rouges, tomates, feta.",
        "price":  9.5,
        "priceLabel":  "Menu 9,50€ / seul 8,50€",
        "image":  "https://images.unsplash.com/photo-1528735602780-2552fd46c7af?auto=format\u0026fit=crop\u0026w=900\u0026q=80",
        "nonOrderable":  false
    },
    {
        "id":  "crepe-miel",
        "name":  "Crêpe Miel",
        "category":  "crepe",
        "description":  "Crêpe sucrée au miel.",
        "price":  0,
        "priceLabel":  "Prix sur place",
        "image":  "https://images.unsplash.com/photo-1519676867240-f03562e64548?auto=format\u0026fit=crop\u0026w=900\u0026q=80",
        "nonOrderable":  true
    },
    {
        "id":  "crepe-nutella",
        "name":  "Crêpe Nutella",
        "category":  "crepe",
        "description":  "Crêpe sucrée au Nutella.",
        "price":  0,
        "priceLabel":  "Prix sur place",
        "image":  "https://images.unsplash.com/photo-1519676867240-f03562e64548?auto=format\u0026fit=crop\u0026w=900\u0026q=80",
        "nonOrderable":  true
    },
    {
        "id":  "crepe-nutella-banane",
        "name":  "Crêpe Nutella banane",
        "category":  "crepe",
        "description":  "Crêpe sucrée Nutella banane.",
        "price":  0,
        "priceLabel":  "Prix sur place",
        "image":  "https://images.unsplash.com/photo-1519676867240-f03562e64548?auto=format\u0026fit=crop\u0026w=900\u0026q=80",
        "nonOrderable":  true
    },
    {
        "id":  "crepe-jambon",
        "name":  "Crêpe Jambon",
        "category":  "crepe",
        "description":  "Fromage râpé, jambon.",
        "price":  0,
        "priceLabel":  "Prix sur place",
        "image":  "https://images.unsplash.com/photo-1519676867240-f03562e64548?auto=format\u0026fit=crop\u0026w=900\u0026q=80",
        "nonOrderable":  true
    },
    {
        "id":  "crepe-thon",
        "name":  "Crêpe Thon",
        "category":  "crepe",
        "description":  "Fromage râpé, thon.",
        "price":  0,
        "priceLabel":  "Prix sur place",
        "image":  "https://images.unsplash.com/photo-1519676867240-f03562e64548?auto=format\u0026fit=crop\u0026w=900\u0026q=80",
        "nonOrderable":  true
    },
    {
        "id":  "crepe-poulet",
        "name":  "Crêpe Poulet",
        "category":  "crepe",
        "description":  "Fromage râpé, poulet.",
        "price":  0,
        "priceLabel":  "Prix sur place",
        "image":  "https://images.unsplash.com/photo-1519676867240-f03562e64548?auto=format\u0026fit=crop\u0026w=900\u0026q=80",
        "nonOrderable":  true
    },
    {
        "id":  "crepe-viande-hachee",
        "name":  "Crêpe Viande hachée",
        "category":  "crepe",
        "description":  "Fromage râpé, viande hachée.",
        "price":  0,
        "priceLabel":  "Prix sur place",
        "image":  "https://images.unsplash.com/photo-1519676867240-f03562e64548?auto=format\u0026fit=crop\u0026w=900\u0026q=80",
        "nonOrderable":  true
    },
    {
        "id":  "chapati-thon",
        "name":  "Chapati Thon",
        "category":  "chapati",
        "description":  "Seul 6€. Menu frite et boisson 7,50€.",
        "price":  6,
        "priceLabel":  "6,00€ / Menu 7,50€",
        "image":  "https://images.unsplash.com/photo-1528735602780-2552fd46c7af?auto=format\u0026fit=crop\u0026w=900\u0026q=80",
        "nonOrderable":  false
    },
    {
        "id":  "chapati-poulet",
        "name":  "Chapati Poulet",
        "category":  "chapati",
        "description":  "Seul 6€. Menu frite et boisson 7,50€.",
        "price":  6,
        "priceLabel":  "6,00€ / Menu 7,50€",
        "image":  "https://images.unsplash.com/photo-1528735602780-2552fd46c7af?auto=format\u0026fit=crop\u0026w=900\u0026q=80",
        "nonOrderable":  false
    },
    {
        "id":  "chapati-viande-hachee",
        "name":  "Chapati Viande hachée",
        "category":  "chapati",
        "description":  "Seul 6€. Menu frite et boisson 7,50€.",
        "price":  6,
        "priceLabel":  "6,00€ / Menu 7,50€",
        "image":  "https://images.unsplash.com/photo-1528735602780-2552fd46c7af?auto=format\u0026fit=crop\u0026w=900\u0026q=80",
        "nonOrderable":  false
    },
    {
        "id":  "duo-1",
        "name":  "Duo 1",
        "category":  "duo",
        "description":  "1 cheese burger, 1 double cheese, frites, boisson 33 cl.",
        "price":  11,
        "priceLabel":  "11,00€",
        "image":  "https://images.unsplash.com/photo-1550547660-d9450f859349?auto=format\u0026fit=crop\u0026w=900\u0026q=80",
        "nonOrderable":  false
    },
    {
        "id":  "duo-2",
        "name":  "Duo 2",
        "category":  "duo",
        "description":  "1 cheese burger, 1 croq\u0027, frites, boisson 33 cl.",
        "price":  9,
        "priceLabel":  "9,00€",
        "image":  "https://images.unsplash.com/photo-1550547660-d9450f859349?auto=format\u0026fit=crop\u0026w=900\u0026q=80",
        "nonOrderable":  false
    },
    {
        "id":  "duo-3",
        "name":  "Duo 3",
        "category":  "duo",
        "description":  "1 cheeseburger, chicken cheese, frites, boisson 33 cl.",
        "price":  9,
        "priceLabel":  "9,00€",
        "image":  "https://images.unsplash.com/photo-1550547660-d9450f859349?auto=format\u0026fit=crop\u0026w=900\u0026q=80",
        "nonOrderable":  false
    },
    {
        "id":  "duo-4",
        "name":  "Duo 4",
        "category":  "duo",
        "description":  "Sandwich au choix, cheese burger, frites, boisson 33 cl.",
        "price":  11.5,
        "priceLabel":  "11,50€",
        "image":  "https://images.unsplash.com/photo-1550547660-d9450f859349?auto=format\u0026fit=crop\u0026w=900\u0026q=80",
        "nonOrderable":  false
    },
    {
        "id":  "panini-viande-hach-e",
        "name":  "Panini Viande hachée",
        "category":  "panini",
        "description":  "Seul 7€. Menu 8,50€.",
        "price":  7,
        "priceLabel":  "7,00€ / Menu 8,50€",
        "image":  "https://images.unsplash.com/photo-1528736235302-52922df5c122?auto=format\u0026fit=crop\u0026w=900\u0026q=80",
        "nonOrderable":  false
    },
    {
        "id":  "panini-thon",
        "name":  "Panini Thon",
        "category":  "panini",
        "description":  "Seul 7€. Menu 8,50€.",
        "price":  7,
        "priceLabel":  "7,00€ / Menu 8,50€",
        "image":  "https://images.unsplash.com/photo-1528736235302-52922df5c122?auto=format\u0026fit=crop\u0026w=900\u0026q=80",
        "nonOrderable":  false
    },
    {
        "id":  "panini-3-fromages",
        "name":  "Panini 3 fromages",
        "category":  "panini",
        "description":  "Seul 7€. Menu 8,50€.",
        "price":  7,
        "priceLabel":  "7,00€ / Menu 8,50€",
        "image":  "https://images.unsplash.com/photo-1528736235302-52922df5c122?auto=format\u0026fit=crop\u0026w=900\u0026q=80",
        "nonOrderable":  false
    },
    {
        "id":  "panini-poulet",
        "name":  "Panini Poulet",
        "category":  "panini",
        "description":  "Seul 7€. Menu 8,50€.",
        "price":  7,
        "priceLabel":  "7,00€ / Menu 8,50€",
        "image":  "https://images.unsplash.com/photo-1528736235302-52922df5c122?auto=format\u0026fit=crop\u0026w=900\u0026q=80",
        "nonOrderable":  false
    },
    {
        "id":  "panini-grec",
        "name":  "Panini Grec",
        "category":  "panini",
        "description":  "Seul 7€. Menu 8,50€.",
        "price":  7,
        "priceLabel":  "7,00€ / Menu 8,50€",
        "image":  "https://images.unsplash.com/photo-1528736235302-52922df5c122?auto=format\u0026fit=crop\u0026w=900\u0026q=80",
        "nonOrderable":  false
    },
    {
        "id":  "panini-tomates",
        "name":  "Panini Tomates",
        "category":  "panini",
        "description":  "Seul 7€. Menu 8,50€.",
        "price":  7,
        "priceLabel":  "7,00€ / Menu 8,50€",
        "image":  "https://images.unsplash.com/photo-1528736235302-52922df5c122?auto=format\u0026fit=crop\u0026w=900\u0026q=80",
        "nonOrderable":  false
    },
    {
        "id":  "texmex-wings-6",
        "name":  "Chicken wings 6 pièces",
        "category":  "texmex",
        "description":  "+1€ boisson 33 cl. Frite ou potatoes.",
        "price":  8,
        "priceLabel":  "8,00€",
        "image":  "https://images.unsplash.com/photo-1562967914-608f82629710?auto=format\u0026fit=crop\u0026w=900\u0026q=80",
        "nonOrderable":  false
    },
    {
        "id":  "texmex-wings-10",
        "name":  "Chicken wings 10 pièces",
        "category":  "texmex",
        "description":  "+1€ boisson 33 cl. Frite ou potatoes.",
        "price":  11,
        "priceLabel":  "11,00€",
        "image":  "https://images.unsplash.com/photo-1562967914-608f82629710?auto=format\u0026fit=crop\u0026w=900\u0026q=80",
        "nonOrderable":  false
    },
    {
        "id":  "texmex-nuggets-6",
        "name":  "Nuggets 6 pièces",
        "category":  "texmex",
        "description":  "+1€ boisson 33 cl. Frite ou potatoes.",
        "price":  7,
        "priceLabel":  "7,00€",
        "image":  "https://images.unsplash.com/photo-1562967914-608f82629710?auto=format\u0026fit=crop\u0026w=900\u0026q=80",
        "nonOrderable":  false
    },
    {
        "id":  "texmex-nuggets-10",
        "name":  "Nuggets 10 pièces",
        "category":  "texmex",
        "description":  "+1€ boisson 33 cl. Frite ou potatoes.",
        "price":  10,
        "priceLabel":  "10,00€",
        "image":  "https://images.unsplash.com/photo-1562967914-608f82629710?auto=format\u0026fit=crop\u0026w=900\u0026q=80",
        "nonOrderable":  false
    },
    {
        "id":  "texmex-tenders-6",
        "name":  "Tenders 6 pièces",
        "category":  "texmex",
        "description":  "+1€ boisson 33 cl. Frite ou potatoes.",
        "price":  9,
        "priceLabel":  "9,00€",
        "image":  "https://images.unsplash.com/photo-1562967914-608f82629710?auto=format\u0026fit=crop\u0026w=900\u0026q=80",
        "nonOrderable":  false
    },
    {
        "id":  "texmex-tenders-10",
        "name":  "Tenders 10 pièces",
        "category":  "texmex",
        "description":  "+1€ boisson 33 cl. Frite ou potatoes.",
        "price":  12.5,
        "priceLabel":  "12,50€",
        "image":  "https://images.unsplash.com/photo-1562967914-608f82629710?auto=format\u0026fit=crop\u0026w=900\u0026q=80",
        "nonOrderable":  false
    },
    {
        "id":  "texmex-jalapenos-6",
        "name":  "Jalapenos 6 pièces",
        "category":  "texmex",
        "description":  "+1€ boisson 33 cl. Frite ou potatoes.",
        "price":  7,
        "priceLabel":  "7,00€",
        "image":  "https://images.unsplash.com/photo-1562967914-608f82629710?auto=format\u0026fit=crop\u0026w=900\u0026q=80",
        "nonOrderable":  false
    },
    {
        "id":  "texmex-jalapenos-10",
        "name":  "Jalapenos 10 pièces",
        "category":  "texmex",
        "description":  "+1€ boisson 33 cl. Frite ou potatoes.",
        "price":  10,
        "priceLabel":  "10,00€",
        "image":  "https://images.unsplash.com/photo-1562967914-608f82629710?auto=format\u0026fit=crop\u0026w=900\u0026q=80",
        "nonOrderable":  false
    },
    {
        "id":  "texmex-mozza-6",
        "name":  "Mozza sticks 6 pièces",
        "category":  "texmex",
        "description":  "+1€ boisson 33 cl. Frite ou potatoes.",
        "price":  7,
        "priceLabel":  "7,00€",
        "image":  "https://images.unsplash.com/photo-1562967914-608f82629710?auto=format\u0026fit=crop\u0026w=900\u0026q=80",
        "nonOrderable":  false
    },
    {
        "id":  "texmex-mozza-10",
        "name":  "Mozza sticks 10 pièces",
        "category":  "texmex",
        "description":  "+1€ boisson 33 cl. Frite ou potatoes.",
        "price":  10,
        "priceLabel":  "10,00€",
        "image":  "https://images.unsplash.com/photo-1562967914-608f82629710?auto=format\u0026fit=crop\u0026w=900\u0026q=80",
        "nonOrderable":  false
    },
    {
        "id":  "menu-enfant",
        "name":  "Menu enfant",
        "category":  "kid",
        "description":  "Cheeseburger, frites, boisson, Kinder surprise.",
        "price":  8.5,
        "priceLabel":  "8,50€",
        "image":  "https://images.unsplash.com/photo-1561758033-d89a9ad46330?auto=format\u0026fit=crop\u0026w=900\u0026q=80",
        "nonOrderable":  false
    },
    {
        "id":  "supplements-generaux",
        "name":  "Suppléments",
        "category":  "special",
        "description":  "Sauce fromagère maison +1,50€. Fromage Boursin, raclette ou chèvre +1€. Jambon +1€. Lardon +1€. Double viande +2€. Carte fidélité : 11ème menu gratuit.",
        "price":  0,
        "priceLabel":  "Infos",
        "image":  "https://images.unsplash.com/photo-1550547660-d9450f859349?auto=format\u0026fit=crop\u0026w=900\u0026q=80",
        "nonOrderable":  true
    },
    {
        "id":  "dessert-tiramisu",
        "name":  "Tiramisu",
        "category":  "dessert",
        "description":  "Dessert frais et gourmand.",
        "price":  3,
        "priceLabel":  "3,00€",
        "image":  "https://images.unsplash.com/photo-1571877227200-a0d98ea607e9?auto=format\u0026fit=crop\u0026w=900\u0026q=80",
        "nonOrderable":  false
    },
    {
        "id":  "dessert-tarte-daim",
        "name":  "Tarte Daim",
        "category":  "dessert",
        "description":  "Tarte Daim croquante et fondante.",
        "price":  3,
        "priceLabel":  "3,00€",
        "image":  "https://www.ikea.com/fr/fr/images/products/daim-tarte-amandes-chocolat-et-caramel-surgele__0800163_pe767774_s5.jpg?f=s",
        "nonOrderable":  false
    },
    {
        "id":  "drink-coca-cola-canette",
        "name":  "Coca Cola canette",
        "category":  "drink",
        "description":  "Canette 33 cl.",
        "price":  1.5,
        "priceLabel":  "1,50€",
        "image":  "assets/Coca%20cola%20canette.png",
        "nonOrderable":  false
    },
    {
        "id":  "drink-coca-cola-bouteille",
        "name":  "Coca Cola bouteille",
        "category":  "drink",
        "description":  "Bouteille fraîche.",
        "price":  2,
        "priceLabel":  "2,00€",
        "image":  "assets/Coca-cola-bouteuille.png",
        "nonOrderable":  false
    },
    {
        "id":  "drink-coca-zero",
        "name":  "Coca zéro",
        "category":  "drink",
        "description":  "Canette 33 cl.",
        "price":  1.5,
        "priceLabel":  "1,50€",
        "image":  "assets/Coca%20z%C3%A9ro.png",
        "nonOrderable":  false
    },
    {
        "id":  "drink-coca-cherry",
        "name":  "Coca cherry",
        "category":  "drink",
        "description":  "Canette 33 cl.",
        "price":  1.5,
        "priceLabel":  "1,50€",
        "image":  "assets/Coca%20cherry.png",
        "nonOrderable":  false
    },
    {
        "id":  "drink-pepsi-canette",
        "name":  "Pepsi canette",
        "category":  "drink",
        "description":  "Canette 33 cl.",
        "price":  1.5,
        "priceLabel":  "1,50€",
        "image":  "assets/Pepsi%20canette.png",
        "nonOrderable":  false
    },
    {
        "id":  "drink-pepsi-bouteille",
        "name":  "Pepsi bouteille",
        "category":  "drink",
        "description":  "Bouteille fraîche.",
        "price":  2,
        "priceLabel":  "2,00€",
        "image":  "assets/Pepsi%20bouteuille.png",
        "nonOrderable":  false
    },
    {
        "id":  "drink-fanta-orange",
        "name":  "Fanta orange",
        "category":  "drink",
        "description":  "Boisson fraîche.",
        "price":  1.5,
        "priceLabel":  "1,50€",
        "image":  "assets/Fanta%20orange.png",
        "nonOrderable":  false
    },
    {
        "id":  "drink-fanta-citron",
        "name":  "Fanta citron",
        "category":  "drink",
        "description":  "Boisson fraîche.",
        "price":  1.5,
        "priceLabel":  "1,50€",
        "image":  "assets/Fanta%20citron.png",
        "nonOrderable":  false
    },
    {
        "id":  "drink-fanta-exotic",
        "name":  "Fanta exotic",
        "category":  "drink",
        "description":  "Boisson fraîche.",
        "price":  1.5,
        "priceLabel":  "1,50€",
        "image":  "assets/Fanta%20exotic.png",
        "nonOrderable":  false
    },
    {
        "id":  "drink-oasis-pomme",
        "name":  "Oasis pomme",
        "category":  "drink",
        "description":  "Boisson fraîche.",
        "price":  1.5,
        "priceLabel":  "1,50€",
        "image":  "assets/Oasis%20pomme.png",
        "nonOrderable":  false
    },
    {
        "id":  "drink-oasis-tropical",
        "name":  "Oasis tropical",
        "category":  "drink",
        "description":  "Boisson fraîche.",
        "price":  1.5,
        "priceLabel":  "1,50€",
        "image":  "assets/Oasis%20tropical.png",
        "nonOrderable":  false
    },
    {
        "id":  "drink-oasis-tropical-bouteille",
        "name":  "Oasis tropical bouteille",
        "category":  "drink",
        "description":  "Bouteille fraîche.",
        "price":  2,
        "priceLabel":  "2,00€",
        "image":  "assets/Oasis%20tropical%20bouteuille.png",
        "nonOrderable":  false
    },
    {
        "id":  "drink-schweppes-agrumes",
        "name":  "Schweppes agrumes",
        "category":  "drink",
        "description":  "Boisson fraîche.",
        "price":  1.5,
        "priceLabel":  "1,50€",
        "image":  "assets/Schweppes%20agrumes.png",
        "nonOrderable":  false
    },
    {
        "id":  "drink-orangina",
        "name":  "Orangina",
        "category":  "drink",
        "description":  "Boisson fraîche.",
        "price":  1.5,
        "priceLabel":  "1,50€",
        "image":  "assets/Orangina.png",
        "nonOrderable":  false
    },
    {
        "id":  "drink-7up",
        "name":  "7 up",
        "category":  "drink",
        "description":  "Boisson fraîche.",
        "price":  1.5,
        "priceLabel":  "1,50€",
        "image":  "assets/7%20up.png",
        "nonOrderable":  false
    },
    {
        "id":  "drink-sprite",
        "name":  "Sprite",
        "category":  "drink",
        "description":  "Boisson fraîche.",
        "price":  1.5,
        "priceLabel":  "1,50€",
        "image":  "assets/Sprite.png",
        "nonOrderable":  false
    },
    {
        "id":  "drink-red-bull",
        "name":  "Red Bull",
        "category":  "drink",
        "description":  "Boisson énergisante fraîche.",
        "price":  2.5,
        "priceLabel":  "2,50€",
        "image":  "assets/Red%20bull.png",
        "nonOrderable":  false
    },
    {
        "id":  "drink-ayran",
        "name":  "Ayran",
        "category":  "drink",
        "description":  "Boisson fraîche.",
        "price":  1.5,
        "priceLabel":  "1,50€",
        "image":  "assets/Ayran.png",
        "nonOrderable":  false
    },
    {
        "id":  "drink-perrier",
        "name":  "Perrier",
        "category":  "drink",
        "description":  "Eau gazeuse fraîche 33 cl.",
        "price":  1.5,
        "priceLabel":  "1,50€",
        "image":  "assets/Perrier.png",
        "nonOrderable":  false
    },
    {
        "id":  "drink-eau",
        "name":  "Petite bouteille d\u0027eau",
        "category":  "drink",
        "description":  "Eau fraîche 33 cl.",
        "price":  1,
        "priceLabel":  "1,00€",
        "image":  "assets/petite%20bouteuille%20d\u0027eau.png",
        "nonOrderable":  false
    }
];

const supplementItems = [
  { id: "supp-sauces", name: "Sauces gratuites", category: "supplement", description: "Mayonnaise, ketchup, alg\u00e9rienne, harissa, sauce blanche, barbecue, biggy, samoura\u00ef, andalouse, curry, poivre, moutarde, burger, tartare.", price: 0, priceLabel: "Gratuit", image: "https://images.unsplash.com/photo-1472476443507-c7a5948772fc?auto=format&fit=crop&w=900&q=80", nonOrderable: false },
  { id: "supp-frites", name: "Frites", category: "supplement", description: "Portion de frites.", price: 1.5, priceLabel: "1,50\u20ac", image: "https://images.unsplash.com/photo-1573080496219-bb080dd4f877?auto=format&fit=crop&w=900&q=80", nonOrderable: false },
  { id: "supp-potatoes", name: "Potatoes", category: "supplement", description: "Portion de potatoes.", price: 2, priceLabel: "2,00\u20ac", image: "https://images.unsplash.com/photo-1639024471283-03518883512d?auto=format&fit=crop&w=900&q=80", nonOrderable: false },
  { id: "supp-oeuf", name: "\u0152uf", category: "supplement", description: "Suppl\u00e9ment \u0153uf.", price: 1, priceLabel: "1,00\u20ac", image: "https://images.unsplash.com/photo-1525351484163-7529414344d8?auto=format&fit=crop&w=900&q=80", nonOrderable: false },
  { id: "supp-bacon", name: "Bacon de b\u0153uf", category: "supplement", description: "Suppl\u00e9ment bacon de b\u0153uf.", price: 1, priceLabel: "1,00\u20ac", image: "https://images.unsplash.com/photo-1604909052743-94e838986d24?auto=format&fit=crop&w=900&q=80", nonOrderable: false },
  { id: "supp-sauce-fromagere", name: "Sauce fromag\u00e8re maison", category: "supplement", description: "Suppl\u00e9ment sauce fromag\u00e8re maison.", price: 1.5, priceLabel: "1,50\u20ac", image: "https://images.unsplash.com/photo-1472476443507-c7a5948772fc?auto=format&fit=crop&w=900&q=80", nonOrderable: false },
  { id: "supp-double-fromage", name: "Double fromage", category: "supplement", description: "Suppl\u00e9ment double fromage.", price: 0.8, priceLabel: "0,80\u20ac", image: "https://images.unsplash.com/photo-1486297678162-eb2a19b0a32d?auto=format&fit=crop&w=900&q=80", nonOrderable: false },
  { id: "supp-fromage", name: "Fromage au choix", category: "supplement", description: "Boursin, raclette ou ch\u00e8vre.", price: 1, priceLabel: "1,00\u20ac", image: "https://images.unsplash.com/photo-1486297678162-eb2a19b0a32d?auto=format&fit=crop&w=900&q=80", nonOrderable: false },
  { id: "supp-jambon", name: "Jambon", category: "supplement", description: "Suppl\u00e9ment jambon.", price: 1, priceLabel: "1,00\u20ac", image: "https://images.unsplash.com/photo-1524438418049-ab2acb7aa48f?auto=format&fit=crop&w=900&q=80", nonOrderable: false },
  { id: "supp-lardon", name: "Lardon", category: "supplement", description: "Suppl\u00e9ment lardon.", price: 1, priceLabel: "1,00\u20ac", image: "https://images.unsplash.com/photo-1604909052743-94e838986d24?auto=format&fit=crop&w=900&q=80", nonOrderable: false },
  { id: "supp-double-viande", name: "Double viande", category: "supplement", description: "Suppl\u00e9ment double viande.", price: 2, priceLabel: "2,00\u20ac", image: "assets/burger-cheese-ai.png", nonOrderable: false },
  { id: "supp-tacos-gratine", name: "Tacos gratin\u00e9", category: "supplement", description: "Suppl\u00e9ment tacos gratin\u00e9.", price: 1, priceLabel: "1,00\u20ac", image: "https://images.unsplash.com/photo-1633321702518-7feccafb94d5?auto=format&fit=crop&w=900&q=80", nonOrderable: false },
  { id: "supp-bordure-fromage", name: "Bordure fromage", category: "supplement", description: "Cheesy crust pour pizza.", price: 2.5, priceLabel: "2,50\u20ac", image: "https://images.unsplash.com/photo-1604382354936-07c5d9983bd3?auto=format&fit=crop&w=900&q=80", nonOrderable: false },
  { id: "supp-ingredient", name: "Ingr\u00e9dient suppl\u00e9mentaire", category: "supplement", description: "Ingr\u00e9dient suppl\u00e9mentaire au choix.", price: 1.5, priceLabel: "1,50\u20ac", image: "https://images.unsplash.com/photo-1542838132-92c53300491e?auto=format&fit=crop&w=900&q=80", nonOrderable: false }
];

menuItems.push(...supplementItems);

const crepePriceUpdates = {
  "crepe-miel": { price: 3, label: "3,00\u20ac" },
  "crepe-nutella": { price: 4, label: "4,00\u20ac" },
  "crepe-nutella-banane": { price: 5, label: "5,00\u20ac" },
  "crepe-jambon": { price: 5, label: "5,00\u20ac" },
  "crepe-thon": { price: 5, label: "5,00\u20ac" },
  "crepe-poulet": { price: 5, label: "5,00\u20ac" },
  "crepe-viande-hachee": { price: 5, label: "5,00\u20ac" }
};
menuItems.forEach((item) => {
  const crepeUpdate = crepePriceUpdates[item.id];
  if (!crepeUpdate) return;
  item.price = crepeUpdate.price;
  item.priceLabel = crepeUpdate.label;
  item.nonOrderable = false;
});

const pizzaSizePrices = {
  menu: { junior: 5, senior: 16, familiale: 26 },
  single: { junior: 5, senior: 9, familiale: 14 }
};
const pizzaSizeNames = { junior: "Junior", senior: "S\u00e9nior", familiale: "Familiale" };

function getPizzaSizeFromChoice(choice = "") {
  const match = /^pizza-(?:single|menu)-(junior|senior|familiale)$/.exec(choice);
  return match ? match[1] : null;
}

function getPizzaLineTotal(size, quantity) {
  const duoPrice = pizzaSizePrices.menu[size];
  const singlePrice = pizzaSizePrices.single[size];
  if (!duoPrice || !singlePrice || duoPrice === singlePrice) return (singlePrice || 0) * quantity;
  const pairs = Math.floor(quantity / 2);
  const remainder = quantity % 2;
  return pairs * duoPrice + remainder * singlePrice;
}
const pizzaSizeLabel = "Junior : 5,00\u20ac / S\u00e9nior : 9,00\u20ac (2 pour 16,00\u20ac) / Familiale : 14,00\u20ac (2 pour 26,00\u20ac)";
menuItems.forEach((item) => {
  if (item.category === "pizza" && item.id !== "pizza-options") {
    item.price = 9;
    item.priceLabel = pizzaSizeLabel;
    item.nonOrderable = false;
  }
});
const STORAGE_KEYS = {
  orders: "odelices-orders",
  profile: "odelices-profile",
  pendingOrder: "odelices-pending-order"
};

const formatCurrency = (value) =>
  new Intl.NumberFormat("fr-FR", { style: "currency", currency: "EUR" }).format(value);

const menuChoiceCategories = ["burger", "tacos", "sandwich", "plate", "special", "chapati", "panini", "texmex"];
const fixedMenuCategories = ["duo", "kid"];

const isMenuChoiceEligible = (item) =>
  item && !item.nonOrderable && item.category !== "pizza" && menuChoiceCategories.includes(item.category) && Number(item.price) > 0;

const isFixedMenuItem = (item) => item && fixedMenuCategories.includes(item.category);
const isSupplementItem = (item) => item && item.category === "supplement";

const getSinglePrice = (item) => {
  if (!isMenuChoiceEligible(item)) return Number(item.price || 0);
  if (item.category === "tacos") return Math.max(0, Number(item.price) - 1);
  if (item.category === "special" && /^Menu/i.test(item.priceLabel || "")) return Math.max(0, Number(item.price) - 1);
  return Number(item.price || 0);
};

const menuPriceOverrides = {
  "sandwich-falafel": 9.5
};

const getMenuPrice = (item) => {
  if (!isMenuChoiceEligible(item)) return Number(item.price || 0);
  if (menuPriceOverrides[item.id]) return menuPriceOverrides[item.id];
  if (item.category === "tacos") return Number(item.price || 0);
  if (item.category === "chapati" || item.category === "panini") return Number(item.price || 0) + 1.5;
  if (item.category === "special" && /^Menu/i.test(item.priceLabel || "")) return Number(item.price || 0);
  return Number(item.price || 0) + 1;
};

const getChoiceLabel = (choice) => choice === "menu" ? "Menu" : "Seul";
const getEffectivePrice = (item, choice = "single", priceOverride = null) => {
  const overrideNumber = Number(priceOverride);
  if (priceOverride !== null && priceOverride !== "" && Number.isFinite(overrideNumber)) return overrideNumber;
  return isMenuChoiceEligible(item)
    ? (choice === "menu" ? getMenuPrice(item) : getSinglePrice(item))
    : Number(item.price || 0);
};

const getDisplayPrice = (item) => isMenuChoiceEligible(item)
  ? `Seul : ${formatCurrency(getSinglePrice(item))} / Menu : ${formatCurrency(getMenuPrice(item))}`
  : (item.priceLabel || formatCurrency(item.price));

const getChoiceText = (choice, fallback = "") => fallback || (choice ? getChoiceLabel(choice) : "");

const getModeDisplayPrice = (item) => {
  const context = getOrderItemContext(item);
  if (context.price !== null && context.choiceLabel) return `${context.choiceLabel} : ${formatCurrency(context.price)}`;
  if (context.price !== null && item.priceLabel) return item.priceLabel;
  if (context.price !== null) return formatCurrency(context.price);
  return getDisplayPrice(item);
};

const getDefaultChoiceForItem = (item) => getOrderItemContext(item).choice;

const getOrderItemContext = (item, view = getActiveOrderView()) => {
  if (!item || !view) return { choice: "", choiceLabel: "", price: null };
  if (item.category === "pizza" && view.size) {
    const price = pizzaSizePrices[view.mode]?.[view.size] ?? pizzaSizePrices.single[view.size] ?? Number(item.price || 0);
    const sizeName = pizzaSizeNames[view.size] || "Pizza";
    const choiceLabel = view.mode === "menu" && view.size !== "junior" ? `${sizeName} x2` : `${sizeName} seul`;
    return { choice: `pizza-${view.mode}-${view.size}`, choiceLabel, price };
  }
  if (isMenuChoiceEligible(item)) {
    const choice = view.mode === "menu" ? "menu" : "single";
    return { choice, choiceLabel: getChoiceLabel(choice), price: getEffectivePrice(item, choice) };
  }
  return { choice: "", choiceLabel: "", price: Number(item.price || 0) };
};
const sauceCategories = ["burger", "sandwich", "kebab", "plate", "tacos", "chapati", "panini", "special"];
const sauceOptions = [
  "Mayonnaise",
  "Ketchup",
  "Algérienne",
  "Harissa",
  "Sauce blanche",
  "Barbecue",
  "Biggy",
  "Samouraï",
  "Andalouse",
  "Curry",
  "Poivre",
  "Moutarde",
  "Burger",
  "Tartare",
  "Aucune sauce"
];

const needsSauce = (item) => sauceCategories.includes(item.category);
const normalizeSauces = (sauces = []) => Array.isArray(sauces) ? sauces.filter(Boolean) : [sauces].filter(Boolean);
const formatSauces = (sauces = []) => normalizeSauces(sauces).join(", ");
const makeCartKey = (id, sauces = [], choice = "", priceOverride = "", note = "") => {
  const sauceText = formatSauces(sauces);
  return [id, choice, priceOverride, sauceText, note].filter((part) => part !== "" && part !== null && part !== undefined).join("::");
};
const orderViews = [
  { type: "title", label: "1- Menu", children: [
    { type: "title", label: "1.1. Pizzas", children: [
      { id: "menu-pizza-junior", label: "1.1.1 Junior", mode: "menu", category: "pizza", size: "junior" },
      { id: "menu-pizza-senior", label: "1.1.2 S\u00e9nior", mode: "menu", category: "pizza", size: "senior" },
      { id: "menu-pizza-familiale", label: "1.1.3 Familiale", mode: "menu", category: "pizza", size: "familiale" }
    ]},
    { id: "menu-burger", label: "1.2. Burgers", mode: "menu", category: "burger" },
    { id: "menu-sandwich", label: "1.3. Sandwichs", mode: "menu", categories: ["sandwich", "special"] },
    { id: "menu-assiette", label: "1.4. Assiettes", mode: "menu", category: "plate" },
    { id: "menu-tacos", label: "1.5. Tacos", mode: "menu", category: "tacos" },
    { id: "menu-duo", label: "1.6. Duo's", mode: "menu", category: "duo" },
    { id: "menu-panini", label: "1.7. Paninis", mode: "menu", category: "panini" },
    { id: "menu-texmex", label: "1.8. Tex-Mex", mode: "menu", category: "texmex" },
    { type: "title", label: "1.9. Cr\u00eapes", children: [
      { id: "menu-crepe-salee", label: "1.9.1 Cr\u00eapes sal\u00e9es", mode: "menu", category: "crepe", crepeType: "salee" },
      { id: "menu-crepe-sucree", label: "1.9.2 Cr\u00eapes sucr\u00e9es", mode: "menu", category: "crepe", crepeType: "sucree" }
    ]},
    { id: "menu-chapati", label: "1.10. Chapati", mode: "menu", category: "chapati" },
    { id: "menu-enfant", label: "1.11. Menu Enfants", mode: "menu", category: "kid" }
  ]},
  { type: "title", label: "2- Seul", children: [
    { type: "title", label: "2.1. Pizzas", children: [
      { id: "single-pizza-junior", label: "2.1.1 Junior", mode: "single", category: "pizza", size: "junior" },
      { id: "single-pizza-senior", label: "2.1.2 S\u00e9nior", mode: "single", category: "pizza", size: "senior" },
      { id: "single-pizza-familiale", label: "2.1.3 Familiale", mode: "single", category: "pizza", size: "familiale" }
    ]},
    { id: "single-burger", label: "2.2. Burgers", mode: "single", category: "burger" },
    { id: "single-sandwich", label: "2.3. Sandwichs", mode: "single", categories: ["sandwich", "special"] },
    { id: "single-assiette", label: "2.4. Assiettes", mode: "single", category: "plate" },
    { id: "single-tacos", label: "2.5. Tacos", mode: "single", category: "tacos" },
    { id: "single-duo", label: "2.6. Duo's", mode: "single", category: "duo" },
    { id: "single-panini", label: "2.7. Paninis", mode: "single", category: "panini" },
    { id: "single-texmex", label: "2.8. Tex-Mex", mode: "single", category: "texmex" },
    { type: "title", label: "2.9. Cr\u00eapes", children: [
      { id: "single-crepe-salee", label: "2.9.1 Cr\u00eapes sal\u00e9es", mode: "single", category: "crepe", crepeType: "salee" },
      { id: "single-crepe-sucree", label: "2.9.2 Cr\u00eapes sucr\u00e9es", mode: "single", category: "crepe", crepeType: "sucree" }
    ]},
    { id: "single-chapati", label: "2.10. Chapati", mode: "single", category: "chapati" }
  ]},
  { id: "supplements", label: "3- Suppl\u00e9ments", category: "supplement" },
  { id: "desserts", label: "4- Desserts", category: "dessert" },
  { id: "boissons", label: "5- Boissons", category: "drink" }
];

const flattenOrderViews = (nodes, depth = 0, parent = []) => nodes.flatMap((node) => {
  const path = [...parent, node.label];
  const current = node.id ? [{ ...node, depth, path }] : [];
  return current.concat(node.children ? flattenOrderViews(node.children, depth + 1, path) : []);
});
const orderViewList = flattenOrderViews(orderViews);
const orderViewMap = new Map(orderViewList.map((view) => [view.id, view]));
let activeOrderView = "";
const getActiveOrderView = () => activeOrderView ? orderViewMap.get(activeOrderView) || null : null;

const categoryLabels = {
  pizza: "Pizzas",
  burger: "Burgers",
  tacos: "Tacos",
  sandwich: "Sandwichs",
  plate: "Assiettes",
  special: "Spécialités",
  crepe: "Crêpes",
  chapati: "Chapati",
  duo: "Duo's",
  panini: "Paninis",
  texmex: "Tex Mex",
  kid: "Menu enfant",
  dessert: "Desserts",
  drink: "Boissons",
  supplement: "Suppl\u00e9ments"
};

const orderShowcaseSlides = [
  {
    title: "Burgers gourmands",
    note: "Des recettes genereuses a choisir en un clic.",
    image: "assets/burger-big-odelices-ai.png",
    alt: "Burger gourmand Odelices"
  },
  {
    title: "Pizzas bien garnies",
    note: "Choisis une rubrique pour faire apparaitre la carte.",
    image: "assets/pizza O'délices.png",
    alt: "Pizza Odelices"
  },
  {
    title: "Boissons fraiches",
    note: "Une commande plus claire, plus rapide, plus jolie.",
    image: "assets/Oasis tropical.png",
    alt: "Boisson fraiche"
  }
];

let activeCategory = "all";
let activeOrderMode = "menu";
let activeOrderCategoryKey = "all";
let cart = {};
let preparedOrder = null;

const orderTopCategories = [
  { key: "all", label: "Tout" },
  { key: "pizza", category: "pizza", label: "Pizzas", variants: [
      { value: "junior", label: "Junior" },
      { value: "senior", label: "Sénior" },
      { value: "familiale", label: "Familiale" }
    ] },
  { key: "burger", category: "burger", label: "Burgers" },
  { key: "tacos", category: "tacos", label: "Tacos" },
  { key: "sandwich", category: "sandwich", label: "Sandwichs" },
  { key: "special", category: "special", label: "Spécialités" },
  { key: "plate", category: "plate", label: "Assiettes" },
  { key: "crepe", category: "crepe", label: "Crêpes", variants: [
      { value: "salee", label: "Salées" },
      { value: "sucree", label: "Sucrées" }
    ] },
  { key: "chapati", category: "chapati", label: "Chapati" },
  { key: "duo", category: "duo", label: "Duo's" },
  { key: "panini", category: "panini", label: "Paninis" },
  { key: "texmex", category: "texmex", label: "Tex Mex" },
  { key: "kid", category: "kid", label: "Menu enfant" },
  { key: "supplements", id: "supplements", label: "Suppléments" },
  { key: "desserts", id: "desserts", label: "Desserts" },
  { key: "boissons", id: "boissons", label: "Boissons" }
];

function resolveOrderCategoryViewId(def, variantValue) {
  if (def.id) return def.id;
  const mode = def.category === "kid" ? "menu" : activeOrderMode;
  if (def.category === "pizza") return `${mode}-pizza-${variantValue || "senior"}`;
  if (def.category === "crepe") return `${mode}-crepe-${variantValue || "salee"}`;
  if (def.category === "sandwich" || def.category === "special") return `${mode}-sandwich`;
  if (def.category === "plate") return `${mode}-assiette`;
  if (def.category === "kid") return "menu-enfant";
  return `${mode}-${def.category}`;
}

function goToOrderCategory(key) {
  activeOrderCategoryKey = key;
  const def = orderTopCategories.find((item) => item.key === key);
  if (key === "all" || !def) {
    activeOrderView = "";
  } else if (def.variants) {
    activeOrderView = resolveOrderCategoryViewId(def, def.variants[0].value);
  } else {
    activeOrderView = resolveOrderCategoryViewId(def);
  }
  const view = getActiveOrderView();
  if (view?.mode) activeOrderMode = view.mode;
  renderOrderItems();
  document.querySelector("#commande")?.scrollIntoView({ behavior: "smooth", block: "start" });
}

function getNextUpsellStep(category) {
  if (category === "supplement") return "boissons";
  if (category === "drink") return "desserts";
  if (category === "dessert") return null;
  return "supplements";
}

const menuGrid = document.querySelector("#menuGrid");
const orderItems = document.querySelector("#orderItems");
const orderCategoryList = document.querySelector("#orderCategoryList");
const cartList = document.querySelector("#cartList");
const cartTotal = document.querySelector("#cartTotal");
const orderForm = document.querySelector("#orderForm");
const orderMessage = document.querySelector("#orderMessage");
const paymentChoice = document.querySelector("#paymentChoice");
const payCounterButton = document.querySelector("#payCounterButton");
const payOnlineButton = document.querySelector("#payOnlineButton");
const signupForm = document.querySelector("#signupForm");
const signupMessage = document.querySelector("#signupMessage");
const profileSummary = document.querySelector("#profileSummary");
const ordersTable = document.querySelector("#ordersTable");
const itemModal = document.querySelector("#itemModal");
const itemModalImage = document.querySelector("#itemModalImage");
const itemModalCategory = document.querySelector("#itemModalCategory");
const itemModalTitle = document.querySelector("#itemModalTitle");
const itemModalDescription = document.querySelector("#itemModalDescription");
const itemModalPrice = document.querySelector("#itemModalPrice");
const itemModalAdd = document.querySelector("#itemModalAdd");
const itemModalNext = document.querySelector("#itemModalNext");
const sauceChoice = document.querySelector("#sauceChoice");
const itemSauceSelect = document.querySelector("#itemSauceSelect");
const menuChoice = document.querySelector("#menuChoice");
const choiceSingleLabel = document.querySelector("#choiceSingleLabel");
const choiceMenuLabel = document.querySelector("#choiceMenuLabel");
const pizzaChoice = document.querySelector("#pizzaChoice");
const pizzaChoiceOptions = document.querySelector("#pizzaChoiceOptions");
const itemNote = document.querySelector("#itemNote");
const itemQtyValue = document.querySelector("#itemQtyValue");
const itemQtyMinus = document.querySelector("#itemQtyMinus");
const itemQtyPlus = document.querySelector("#itemQtyPlus");
let itemModalQuantity = 1;

function getOrders() {
  return JSON.parse(localStorage.getItem(STORAGE_KEYS.orders) || "[]");
}

function saveOrders(orders) {
  localStorage.setItem(STORAGE_KEYS.orders, JSON.stringify(orders));
}

function getProfile() {
  return JSON.parse(localStorage.getItem(STORAGE_KEYS.profile) || "null");
}

function renderMenu() {
  const visibleItems = activeCategory === "all"
    ? menuItems
    : menuItems.filter((item) => item.category === activeCategory);

  menuGrid.innerHTML = visibleItems.map((item) => `
    <article class="menu-card menu-card-${item.category}${item.available === false ? " menu-card-unavailable" : ""}" data-view="${item.id}" role="button" tabindex="0" aria-label="Voir ${item.name}">
      ${item.available === false ? `<span class="menu-card-badge">${item.outOfStock ? "Rupture de stock" : "Épuisé aujourd'hui"}</span>` : ""}
      <img src="${item.image}" alt="${item.name}">
      <div class="menu-card-body">
        <h3><span>${item.name}</span></h3>
        <p>${item.description}</p>
      </div>
    </article>
  `).join("");
}

function renderOrderCategoryNav() {
  if (!orderCategoryList) return;
  const currentDef = orderTopCategories.find((def) => def.key === activeOrderCategoryKey);

  const tabsHtml = orderTopCategories.map((def) => `
    <button class="order-tab-button ${activeOrderCategoryKey === def.key ? "active" : ""}" type="button" data-order-category="${def.key}">${def.label}</button>
  `).join("");

  const variantsHtml = currentDef && currentDef.variants ? `
    <div class="order-tab-variants">
      ${currentDef.variants.map((variant) => {
        const viewId = resolveOrderCategoryViewId(currentDef, variant.value);
        return `<button class="order-tab-button order-tab-button-sub ${activeOrderView === viewId ? "active" : ""}" type="button" data-order-view="${viewId}">${variant.label}</button>`;
      }).join("")}
    </div>
  ` : "";

  orderCategoryList.innerHTML = `<div class="order-tabs">${tabsHtml}</div>${variantsHtml}`;
}

function renderOrderItems() {
  const view = getActiveOrderView();
  renderOrderCategoryNav();

  if (!view) {
    orderItems.innerHTML = `
      <section class="order-showcase" aria-label="Choix de la commande">
        <div class="order-showcase-gallery">
          ${orderShowcaseSlides.map((slide) => `
            <article class="order-showcase-card">
              <img src="${slide.image}" alt="${slide.alt}">
              <div>
                <strong>${slide.title}</strong>
                <span>${slide.note}</span>
              </div>
            </article>
          `).join("")}
        </div>
      </section>
    `;
    return;
  }

  const crepeSweetIds = ["crepe-miel", "crepe-nutella", "crepe-nutella-banane"];
  const items = menuItems.filter((item) => {
    if (!item || item.nonOrderable) return false;
    const categories = view.categories || [view.category];
    if (!categories.includes(item.category)) return false;
    if (item.category === "pizza" && item.id === "pizza-options") return false;
    if (view.crepeType === "sucree") return crepeSweetIds.includes(item.id);
    if (view.crepeType === "salee") return !crepeSweetIds.includes(item.id);
    return true;
  });

  activeOrderMode = view.mode || activeOrderMode;

  orderItems.innerHTML = `
    <section id="order-${view.id}" class="order-specialty">
      <div class="order-specialty-list">
        ${items.map((item) => {
          const context = getOrderItemContext(item, view);
          const price = context.price === null ? "" : context.price;
          const label = context.choiceLabel || "";
          const unavailable = item.available === false;
          return `
            <article class="order-item order-item-${item.category}${unavailable ? " order-item-unavailable" : ""}" data-view="${item.id}" data-choice="${context.choice}" data-choice-label="${label}" data-price="${price}" role="button" tabindex="0" aria-label="Voir ${item.name}">
              <img src="${item.image}" alt="${item.name}">
              <div>
                <strong>${item.name}</strong>
                <span>${unavailable ? (item.outOfStock ? "Rupture de stock" : "Épuisé aujourd'hui") : getModeDisplayPrice(item)}</span>
              </div>
              ${unavailable ? "" : `<button class="item-add" type="button" data-add="${item.id}" data-choice="${context.choice}" data-choice-label="${label}" data-price="${price}" data-sauce="${formatSauces(item.sauces || [])}" aria-label="Ajouter ${item.name}">+</button>`}
            </article>
          `;
        }).join("")}
      </div>
    </section>
  `;
}

function openItemDetail(id, context = {}) {
  const item = menuItems.find((menuItem) => menuItem.id === id);
  if (!item || !itemModal) return;

  itemModalImage.src = item.image;
  itemModalImage.alt = item.name;
  itemModalCategory.textContent = categoryLabels[item.category] || "Menu";
  itemModalTitle.textContent = item.name;
  itemModalDescription.textContent = item.description;
  const contextPrice = context.price !== undefined && context.price !== "" ? Number(context.price) : null;
  const contextLabel = context.choiceLabel || "";
  itemModalPrice.textContent = contextPrice !== null && Number.isFinite(contextPrice) ? `${contextLabel ? `${contextLabel} : ` : ""}${formatCurrency(contextPrice)}` : getDisplayPrice(item);
  if (menuChoice) {
    const eligible = isMenuChoiceEligible(item) && !context.choice;
    menuChoice.hidden = !eligible;
    if (eligible) {
      choiceSingleLabel.textContent = `Seul : ${formatCurrency(getSinglePrice(item))}`;
      choiceMenuLabel.textContent = `Menu : ${formatCurrency(getMenuPrice(item))}`;
      const defaultChoice = activeOrderMode === "menu" ? "menu" : "single";
      const defaultInput = menuChoice.querySelector(`input[value="${defaultChoice}"]`);
      if (defaultInput) defaultInput.checked = true;
    }
  }
  if (itemModalNext) {
    const nextStepKey = getNextUpsellStep(item.category);
    const nextStepLabels = { supplements: "Suivant : Suppléments", boissons: "Suivant : Boissons", desserts: "Suivant : Desserts" };
    itemModalNext.textContent = nextStepKey ? nextStepLabels[nextStepKey] : "Voir ma commande";
    itemModalNext.dataset.nextStep = nextStepKey || "";
  }

  itemModalAdd.dataset.add = item.id;
  itemModalAdd.dataset.choice = context.choice || "";
  itemModalAdd.dataset.choiceLabel = context.choiceLabel || "";
  itemModalAdd.dataset.price = context.price || "";

  if (pizzaChoice) {
    const pizzaSelectable = item.category === "pizza" && item.id !== "pizza-options" && !context.choice;
    pizzaChoice.hidden = !pizzaSelectable;
    if (pizzaSelectable) {
      const pizzaSizes = [
        { size: "junior", label: "Junior" },
        { size: "senior", label: "Sénior" },
        { size: "familiale", label: "Familiale" }
      ];
      pizzaChoiceOptions.innerHTML = pizzaSizes.map((row) => {
        const price = pizzaSizePrices.single[row.size];
        const choiceValue = `pizza-single-${row.size}`;
        const checked = row.size === "senior";
        return `<label class="pizza-size-row">
          <input type="radio" name="itemPizzaChoice" value="${choiceValue}" data-price="${price}" data-label="${row.label}" ${checked ? "checked" : ""}>
          <span class="pizza-size-name">${row.label}</span>
          <span class="pizza-size-price">${formatCurrency(price)}</span>
        </label>`;
      }).join("");
      const defaultInput = pizzaChoiceOptions.querySelector("input:checked");
      itemModalAdd.dataset.choice = defaultInput.value;
      itemModalAdd.dataset.choiceLabel = defaultInput.dataset.label;
      itemModalAdd.dataset.price = defaultInput.dataset.price;
      updatePizzaPricePreview();
    }
  }

  if (itemNote) itemNote.value = "";
  itemModalQuantity = 1;
  if (itemQtyValue) itemQtyValue.textContent = "1";

  itemModalAdd.hidden = Boolean(item.nonOrderable) || item.available === false;
  if (item.available === false) {
    itemModalPrice.textContent = item.outOfStock ? "Rupture de stock" : "Épuisé pour aujourd'hui";
  }
  itemModal.hidden = false;
  document.body.classList.add("modal-open");
}

function updatePizzaPricePreview() {
  const input = pizzaChoiceOptions?.querySelector("input:checked");
  if (!input) return;
  itemModalAdd.dataset.choice = input.value;
  itemModalAdd.dataset.choiceLabel = input.dataset.label;
  itemModalAdd.dataset.price = input.dataset.price;
  const size = getPizzaSizeFromChoice(input.value);
  const lineTotal = getPizzaLineTotal(size, itemModalQuantity);
  const hasDuoDiscount = pizzaSizePrices.menu[size] !== pizzaSizePrices.single[size] && Math.floor(itemModalQuantity / 2) > 0;
  itemModalPrice.textContent = `${itemModalQuantity} x ${input.dataset.label} = ${formatCurrency(lineTotal)}${hasDuoDiscount ? " (tarif duo appliqué)" : ""}`;
}

pizzaChoiceOptions?.addEventListener("change", (event) => {
  const input = event.target.closest('input[name="itemPizzaChoice"]');
  if (!input) return;
  updatePizzaPricePreview();
});

itemQtyMinus?.addEventListener("click", () => {
  itemModalQuantity = Math.max(1, itemModalQuantity - 1);
  itemQtyValue.textContent = String(itemModalQuantity);
  if (pizzaChoice && !pizzaChoice.hidden) updatePizzaPricePreview();
});

itemQtyPlus?.addEventListener("click", () => {
  itemModalQuantity += 1;
  itemQtyValue.textContent = String(itemModalQuantity);
  if (pizzaChoice && !pizzaChoice.hidden) updatePizzaPricePreview();
});

function closeItemDetail() {
  if (!itemModal) return;
  itemModal.hidden = true;
  document.body.classList.remove("modal-open");
}
function getCartRows() {
  return Object.entries(cart)
    .map(([key, value]) => {
      const quantity = typeof value === "number" ? value : value.quantity;
      const keyParts = key.split("::");
      const itemId = typeof value === "number" ? keyParts[0] : value.id;
      const sauces = typeof value === "number" ? (keyParts[3] ? keyParts[3].split(", ") : []) : normalizeSauces(value.sauces || value.sauce);
      const choice = typeof value === "number" ? (keyParts[1] || "") : (value.choice || "");
      const choiceLabel = typeof value === "number" ? "" : (value.choiceLabel || "");
      const priceOverride = typeof value === "number" ? (keyParts[2] || "") : (value.priceOverride ?? "");
      const note = typeof value === "number" ? (keyParts[4] || "") : (value.note || "");
      const item = menuItems.find((menuItem) => menuItem.id === itemId);
      if (!item) return null;
      const price = getEffectivePrice(item, choice, priceOverride);
      const pizzaSize = item.category === "pizza" ? getPizzaSizeFromChoice(choice) : null;
      const lineTotal = pizzaSize ? getPizzaLineTotal(pizzaSize, quantity) : price * quantity;
      return { ...item, cartKey: key, sauces, choice, choiceLabel, note, price, pizzaSize, lineTotal, quantity };
    })
    .filter(Boolean);
}

function getCartTotal() {
  return getCartRows().reduce((sum, item) => sum + item.lineTotal, 0);
}

function renderCart() {
  const rows = getCartRows();
  const total = getCartTotal();
  cartTotal.textContent = formatCurrency(total);

  if (!rows.length) {
    cartList.className = "cart-list empty";
    cartList.textContent = "Votre panier est vide.";
    return;
  }

  cartList.className = "cart-list";
  cartList.innerHTML = rows.map((item) => {
    const hasDuoDiscount = item.pizzaSize && pizzaSizePrices.menu[item.pizzaSize] !== pizzaSizePrices.single[item.pizzaSize] && Math.floor(item.quantity / 2) > 0;
    const lineText = item.pizzaSize
      ? `${item.quantity} x ${pizzaSizeNames[item.pizzaSize]} = ${formatCurrency(item.lineTotal)}${hasDuoDiscount ? " (tarif duo appliqué)" : ""}`
      : `${item.quantity} x ${item.choice ? `${getChoiceText(item.choice, item.choiceLabel)} ${formatCurrency(item.price)}` : formatCurrency(item.price)}`;
    return `
    <div class="cart-row">
      <div>
        <strong>${item.name}</strong>
        <span>${lineText}${item.sauces?.length ? ` / Sauces offertes : ${formatSauces(item.sauces)}` : ""}</span>
        ${item.note ? `<span class="cart-note">Note : ${item.note}</span>` : ""}
      </div>
      <div class="cart-controls">
        <button class="quantity-button" type="button" data-decrease="${item.cartKey}" aria-label="Retirer ${item.name}">-</button>
        <strong>${item.quantity}</strong>
        <button class="quantity-button" type="button" data-add="${item.id}" data-choice="${item.choice || ""}" data-choice-label="${item.choiceLabel || ""}" data-price="${item.price}" data-sauce="${formatSauces(item.sauces || [])}" data-note="${item.note || ""}" data-repeat="true" aria-label="Ajouter ${item.name}">+</button>
      </div>
    </div>
  `;
  }).join("");
}

function addToCart(id, sauces = [], choice = "", priceOverride = "", choiceLabel = "", note = "", quantity = 1) {
  const item = menuItems.find((menuItem) => menuItem.id === id);
  const selectedSauces = item && needsSauce(item) ? normalizeSauces(sauces) : [];
  const selectedChoice = choice || (item && isMenuChoiceEligible(item) ? "single" : "");
  const selectedChoiceLabel = selectedChoice ? getChoiceText(selectedChoice, choiceLabel) : "";
  const selectedPriceOverride = priceOverride !== undefined && priceOverride !== null ? priceOverride : "";
  const selectedNote = (note || "").trim();
  const addedQuantity = Math.max(1, Number(quantity) || 1);
  const key = makeCartKey(id, selectedSauces, selectedChoice, selectedPriceOverride, selectedNote);
  const current = cart[key];
  cart[key] = current
    ? { ...current, quantity: current.quantity + addedQuantity }
    : { id, sauces: selectedSauces, choice: selectedChoice, choiceLabel: selectedChoiceLabel, priceOverride: selectedPriceOverride, note: selectedNote, quantity: addedQuantity };
  renderCart();
}

function decreaseCart(key) {
  if (!cart[key]) return;
  cart[key].quantity -= 1;
  if (cart[key].quantity <= 0) {
    delete cart[key];
  }
  renderCart();
}

function renderProfile() {
  const profile = getProfile();
  if (!profile) {
    profileSummary.textContent = "Aucun client inscrit pour le moment.";
    return;
  }

  profileSummary.innerHTML = `
    <strong>${profile.name}</strong><br>
    ${profile.email}<br>
    ${profile.phone}<br>
    Inscrit le ${profile.createdAt}
  `;
  document.querySelector("#customerName").value = profile.name;
  document.querySelector("#customerPhone").value = profile.phone;
}


function buildOrder(formData, rows, status = "Validée") {
  return {
    id: `CMD-${Date.now()}`,
    customerName: formData.get("customerName"),
    customerPhone: formData.get("customerPhone"),
    pickupTime: formData.get("pickupTime"),
    paymentMethod: "À choisir",
    notes: formData.get("orderNotes"),
    items: rows.map(({ id, name, price, quantity, sauces, choice, choiceLabel, note, lineTotal }) => ({ id, name, price, quantity, sauces, choice, choiceLabel, note, lineTotal })),
    total: getCartTotal(),
    status,
    createdAt: new Date().toLocaleString("fr-FR")
  };
}

function completeLocalOrder(order, message) {
  saveOrders([order, ...getOrders()]);
  cart = {};
  renderCart();
  renderOrders();
  orderForm.reset();
  renderProfile();
  orderMessage.textContent = message;
}

async function startSecurePayment(order) {
  localStorage.setItem(STORAGE_KEYS.pendingOrder, JSON.stringify(order));
  orderMessage.textContent = "Redirection vers le paiement...";

  const response = await fetch("/api/create-checkout-session", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ order })
  });
  const data = await response.json();

  if (!response.ok || !data.url) {
    orderMessage.textContent = data.error || "Paiement indisponible pour le moment.";
    return;
  }

  window.location.href = data.url;
}

function handlePaymentReturn() {
  const params = new URLSearchParams(window.location.search);
  const payment = params.get("payment");
  if (!payment) return;

  const pending = JSON.parse(localStorage.getItem(STORAGE_KEYS.pendingOrder) || "null");
  if (payment === "success" && pending) {
    const paidOrder = { ...pending, paymentMethod: "Paiement en ligne", status: "Payée en ligne" };
    saveOrders([paidOrder, ...getOrders()]);
    localStorage.removeItem(STORAGE_KEYS.pendingOrder);
    cart = {};
    renderCart();
    renderOrders();
    orderMessage.textContent = "Paiement validé. La commande apparaît dans le suivi interne.";
  }

  if (payment === "cancel") {
    orderMessage.textContent = "Paiement annulé. Vous pouvez réessayer ou choisir le paiement au comptoir.";
  }

  window.history.replaceState({}, document.title, `${window.location.pathname}#commande`);
}
function renderOrders() {
  const orders = getOrders();
  const completed = orders.filter((order) => order.status !== "Client absent");
  const absent = orders.filter((order) => order.status === "Client absent");
  const completedTotal = completed.reduce((sum, order) => sum + (Number(order.total) || 0), 0);
  const absentTotal = absent.reduce((sum, order) => sum + (Number(order.total) || 0), 0);

  document.querySelector("#completedTotal").textContent = formatCurrency(completedTotal);
  document.querySelector("#absentTotal").textContent = formatCurrency(absentTotal);
  document.querySelector("#netTotal").textContent = formatCurrency(completedTotal);

  if (!orders.length) {
    ordersTable.innerHTML = '<div class="empty-orders">Aucune commande pour le moment.</div>';
    return;
  }

  ordersTable.innerHTML = `
    <table>
      <thead>
        <tr>
          <th>Client</th>
          <th>Heure</th>
          <th>Commande</th>
          <th>Paiement</th>
          <th>Total</th>
          <th>Statut</th>
          <th>Action</th>
        </tr>
      </thead>
      <tbody>
        ${orders.map((order) => `
          <tr>
            <td><strong>${order.customerName}</strong><br>${order.customerPhone}</td>
            <td>${order.pickupTime}</td>
            <td>${order.items.map((item) => {
              const qty = item.quantity || 1;
              const lineTotal = Number.isFinite(item.lineTotal) ? item.lineTotal : (Number(item.price) || 0) * qty;
              return `${qty} x ${item.name}${item.choice ? ` (${getChoiceText(item.choice, item.choiceLabel)})` : ""} = ${formatCurrency(lineTotal)}${item.sauces?.length ? ` - Sauces offertes : ${formatSauces(item.sauces)}` : ""}${item.note ? ` - Note : ${item.note}` : ""}`;
            }).join("<br>")}</td>
            <td>${order.paymentMethod}</td>
            <td>${formatCurrency(Number(order.total) || 0)}</td>
            <td><span class="status-pill ${order.status === "Client absent" ? "absent" : ""}">${order.status}</span></td>
            <td>
              <button class="status-button" type="button" data-absent="${order.id}">
                ${order.status === "Client absent" ? "Remettre validée" : "Client absent"}
              </button>
            </td>
          </tr>
        `).join("")}
      </tbody>
    </table>
  `;
}


document.querySelectorAll(".tab-button").forEach((button) => {
  button.addEventListener("click", () => {
    activeCategory = button.dataset.category;
    document.querySelectorAll(".tab-button").forEach((tab) => tab.classList.remove("active"));
    button.classList.add("active");
    renderMenu();
  });
});

document.addEventListener("click", (event) => {
  const addButton = event.target.closest("[data-add]");
  const decreaseButton = event.target.closest("[data-decrease]");
  const absentButton = event.target.closest("[data-absent]");
  const detailCard = event.target.closest("[data-view]");
  const closeDetail = event.target.closest("[data-close-detail]");
  const orderNavButton = event.target.closest("[data-order-view]");
  const orderCategoryButton = event.target.closest("[data-order-category]");

  if (orderCategoryButton) {
    goToOrderCategory(orderCategoryButton.dataset.orderCategory);
    return;
  }

  if (orderNavButton) {
    activeOrderView = orderNavButton.dataset.orderView;
    const view = getActiveOrderView();
    if (view?.mode) activeOrderMode = view.mode;
    renderOrderItems();
    document.querySelector("#commande")?.scrollIntoView({ behavior: "smooth", block: "start" });
    return;
  }

  if (addButton) {
    const item = menuItems.find((menuItem) => menuItem.id === addButton.dataset.add);
    if (item && item.available === false) return;
    if (addButton !== itemModalAdd && !addButton.dataset.repeat && (isMenuChoiceEligible(item) || addButton.dataset.choice || addButton.dataset.price)) {
      openItemDetail(item.id, { choice: addButton.dataset.choice || "", choiceLabel: addButton.dataset.choiceLabel || "", price: addButton.dataset.price || "" });
      return;
    }
    const selectedSauces = addButton.dataset.sauce ? addButton.dataset.sauce.split(", ").filter(Boolean) : (itemSauceSelect && !itemSauceSelect.closest("[hidden]") ? Array.from(itemSauceSelect.querySelectorAll("input:checked")).map((input) => input.value) : []);
    const selectedChoice = addButton.dataset.choice || (menuChoice && !menuChoice.closest("[hidden]") ? menuChoice.querySelector('input[name="itemMenuChoice"]:checked')?.value : "");
    const selectedNote = addButton === itemModalAdd ? (itemNote?.value || "") : (addButton.dataset.note || "");
    const selectedQuantity = addButton === itemModalAdd ? itemModalQuantity : 1;
    addToCart(addButton.dataset.add, selectedSauces, selectedChoice, addButton.dataset.price || "", addButton.dataset.choiceLabel || "", selectedNote, selectedQuantity);
    if (addButton === itemModalAdd) {
      const originalLabel = addButton.textContent;
      addButton.textContent = "Ajouté ✓";
      setTimeout(() => { addButton.textContent = originalLabel; }, 1200);
      itemModalQuantity = 1;
      if (itemQtyValue) itemQtyValue.textContent = "1";
    }
    return;
  }

  if (event.target.closest("#itemModalNext")) {
    const nextStep = itemModalNext?.dataset.nextStep || "";
    closeItemDetail();
    if (nextStep) {
      goToOrderCategory(nextStep);
    } else {
      document.querySelector("#commande")?.scrollIntoView({ behavior: "smooth", block: "start" });
    }
    return;
  }

  if (closeDetail) {
    closeItemDetail();
    return;
  }

  if (detailCard) {
    openItemDetail(detailCard.dataset.view, { choice: detailCard.dataset.choice || "", choiceLabel: detailCard.dataset.choiceLabel || "", price: detailCard.dataset.price || "" });
    return;
  }

  if (decreaseButton) {
    decreaseCart(decreaseButton.dataset.decrease);
  }

  if (absentButton) {
    const orders = getOrders().map((order) => {
      if (order.id !== absentButton.dataset.absent) return order;
      return {
        ...order,
        status: order.status === "Client absent" ? "Validée" : "Client absent"
      };
    });
    saveOrders(orders);
    renderOrders();
  }
});


document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") {
    closeItemDetail();
    return;
  }

  if (event.key !== "Enter" && event.key !== " ") return;
  const detailCard = event.target.closest("[data-view]");
  if (!detailCard) return;
  event.preventDefault();
  openItemDetail(detailCard.dataset.view);
});
orderForm.addEventListener("submit", async (event) => {
  event.preventDefault();
  const rows = getCartRows();

  if (!rows.length) {
    orderMessage.textContent = "Ajoutez au moins un produit avant de valider.";
    return;
  }

  const formData = new FormData(orderForm);
  preparedOrder = buildOrder(formData, rows, "Paiement à choisir");
  if (paymentChoice) paymentChoice.hidden = false;
  orderMessage.textContent = "Commande prête. Choisissez votre mode de paiement.";
});

payCounterButton?.addEventListener("click", () => {
  if (!preparedOrder) {
    orderMessage.textContent = "Validez d'abord la commande.";
    return;
  }

  const counterOrder = {
    ...preparedOrder,
    paymentMethod: "Paiement au comptoir",
    status: "Validée"
  };
  completeLocalOrder(counterOrder, "Commande validée avec paiement au comptoir.");
});

payOnlineButton?.addEventListener("click", async () => {
  if (!preparedOrder) {
    orderMessage.textContent = "Validez d'abord la commande.";
    return;
  }

  const onlineOrder = {
    ...preparedOrder,
    paymentMethod: "Paiement en ligne",
    status: "Paiement en attente"
  };
  await startSecurePayment(onlineOrder);
});

signupForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const profile = {
    name: document.querySelector("#signupName").value,
    email: document.querySelector("#signupEmail").value,
    phone: document.querySelector("#signupPhone").value,
    createdAt: new Date().toLocaleDateString("fr-FR")
  };

  localStorage.setItem(STORAGE_KEYS.profile, JSON.stringify(profile));
  signupForm.reset();
  signupMessage.textContent = "Espace client créé.";
  renderProfile();
});

renderMenu();
renderOrderItems();
renderCart();
renderProfile();
renderOrders();
handlePaymentReturn();

async function refreshMenuFromServer() {
  try {
    const response = await fetch("/api/menu");
    if (!response.ok) return;
    const items = await response.json();
    if (!Array.isArray(items) || !items.length) return;
    menuItems.length = 0;
    menuItems.push(...items);
    renderMenu();
    renderOrderItems();
    renderCart();
  } catch {
    // Hors-ligne ou serveur indisponible : on garde le menu embarqué.
  }
}

refreshMenuFromServer();
