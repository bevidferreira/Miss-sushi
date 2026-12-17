export interface MenuItem {
  id: string;
  name: string;
  pieces?: string;
  price: number;
  description?: string;
  image: string;
}

export interface MenuCategory {
  id: string;
  title: string;
  subtitle: string;
  items: MenuItem[];
}

export function getAssetUrl(relativePath: string): string {
  const base =
    (typeof window !== 'undefined' &&
      (window as unknown as { __ASSET_BASE__?: string }).__ASSET_BASE__) ||
    './';
  return `${base}${relativePath.replace(/^\.?\//, '')}`;
}

export const RESTAURANT_INFO = {
  name: 'Miss Sushi Japanese',
  shortName: 'Miss Sushi',
  tagline:
    'Descubra um oásis de sabores requintados no nosso restaurante de sushi em Colares, Sintra.',
  addressLine1: 'Av. do Atlântico 189a',
  addressLine2: '2705-284 Colares, Portugal',
  region: 'Colares, Sintra',
  phoneDisplay: '+351 961 809 362',
  phoneHref: 'tel:+351961809362',
  whatsappDigits: '351961809362',
  priceRange: '15 – 30 € por pessoa',
  rating: '4,8',
  reviewCount: 597,
  mapsUrl:
    'https://www.google.com/maps/search/?api=1&query=Miss+sushi+Japanese+Av.+do+Atl%C3%A2ntico+189a+2705-284+Colares+Portugal',
};

export const MENU_CATEGORIES: MenuCategory[] = [
  {
    id: 'entradas',
    title: 'Entradas',
    subtitle: 'Criações frias, crocantes e carpaccios de peixe fresco',
    items: [
      {
        id: 'ent-ebi-salmon',
        name: 'Ebi Salmon',
        pieces: '4 Pçs',
        price: 6.99,
        description:
          'Camarão frito envolvido em salmão braseado com ou sem Philadelphia, furikake, sementes de sésamo, alho francês e cebolinha.',
        image: './assets/products/ent-ebi-salmon.jpg',
      },
      {
        id: 'ent-ebi-tempura-kataifi',
        name: 'Ebi Tempura Kataifi',
        pieces: '6 Pçs',
        price: 10.99,
        description:
          'Camarão frito envolto em massa kataifi, folha de shiso em tempura, molho agridoce e maionese.',
        image: './assets/products/ent-ebi-tempura-kataifi.jpg',
      },
      {
        id: 'ent-futomaki-kataifi',
        name: 'Futomaki Kataifi',
        pieces: '6 Pçs',
        price: 9.99,
        description:
          'Futomaki envolvido em massa kataifi crocante com teriyaki, sementes de sésamo e cebolinha.',
        image: './assets/products/ent-futomaki-kataifi.jpg',
      },
      {
        id: 'ent-shake-zuke',
        name: 'Shake Zuke',
        pieces: '10 Pçs',
        price: 11.99,
        description:
          'Lâminas de salmão braseado com foie gras, alho francês frito, furikake, togarashi, sementes de sésamo, cebolinha e molho do chef.',
        image: './assets/products/ent-shake-zuke.jpg',
      },
      {
        id: 'ent-ostra',
        name: 'Ostra',
        pieces: '2 Pçs',
        price: 3.99,
        description:
          'Ostra fresca com molho especial à base de gengibre, saké e especiarias aromáticas.',
        image: './assets/products/ent-ostra.jpg',
      },
      {
        id: 'ent-carpacio-salmon',
        name: 'Carpaccio Salmon',
        pieces: '8 Pçs',
        price: 11.99,
        description:
          'Fatias de barriga de salmão com molho ponzu, ikura, raspa de laranja e rebentos de daikon.',
        image: './assets/products/ent-carpacio-salmon.jpg',
      },
      {
        id: 'ent-usuzukuri-salmon',
        name: 'Usuzukuri Salmon',
        pieces: '18 Pçs',
        price: 14.99,
        description:
          'Lâminas finas de barriga de salmão com cebolinha, raspa de laranja e ikura, servido com ou sem molho.',
        image: './assets/products/ent-usuzukuri-salmon.jpg',
      },
      {
        id: 'ent-carpacio-white-fish',
        name: 'Carpaccio White Fish',
        pieces: '8 Pçs',
        price: 10.99,
        description:
          'Fatias de peixe branco com molho ponzu, jalapeño, folhas de shiso, rabanete, ikura, raspa de limão e rebentos de daikon.',
        image: './assets/products/ent-carpacio-white-fish.jpg',
      },
      {
        id: 'ent-usuzukuri-white-fish',
        name: 'Usuzukuri White Fish',
        pieces: '18 Pçs',
        price: 17.99,
        description:
          'Lâminas finas de peixe branco com folhas de shiso, raspa de limão e yuzu.',
        image: './assets/products/ent-usuzukuri-white-fish.jpg',
      },
      {
        id: 'ent-temaki-california',
        name: 'Temaki California',
        pieces: '1 Pç',
        price: 6.99,
        description:
          'Cone de alga nori crocante recheado com arroz de sushi e seleção California fresca.',
        image: './assets/products/ent-temaki-california.jpg',
      },
    ],
  },
  {
    id: 'nigiri',
    title: 'Nigiri',
    subtitle: 'Peixe selecionado sobre arroz temperado à temperatura perfeita',
    items: [
      {
        id: 'nig-salmon-truffle',
        name: 'Salmon Truffle Oil',
        pieces: '2 Pçs',
        price: 3.99,
        description: 'Salmão fresco finalizado com óleo de trufa e flor de sal.',
        image: './assets/products/nig-salmon-truffle.jpg',
      },
      {
        id: 'nig-atum-black-truffle',
        name: 'Atum Black Truffle',
        pieces: '2 Pçs',
        price: 5.99,
        description: 'Atum com trufa negra, kizami wasabi e molho nikiri.',
        image: './assets/products/nig-atum-black-truffle.jpg',
      },
      {
        id: 'nig-lirio-white-fish',
        name: 'Lírio / White Fish',
        pieces: '2 Pçs',
        price: 3.99,
        description: 'Peixe branco do dia com folha de shiso, pasta de yuzu e malagueta seca.',
        image: './assets/products/nig-lirio-white-fish.jpg',
      },
      {
        id: 'nig-scallops-vieira',
        name: 'Scallops Vieira',
        pieces: '2 Pçs',
        price: 4.99,
        description: 'Vieiras pinceladas com molho nikiri, raspa de limão e ovas ikura.',
        image: './assets/products/nig-scallops-vieira.jpg',
      },
      {
        id: 'nig-unagi',
        name: 'Unagi',
        pieces: '2 Pçs',
        price: 3.5,
        description: 'Enguia grelhada com pimenta sansho, molho teriyaki e togarashi.',
        image: './assets/products/nig-unagi.jpg',
      },
      {
        id: 'nig-shrimp',
        name: 'Shrimp',
        pieces: '2 Pçs',
        price: 2.99,
        description: 'Camarão com maionese japonesa e ovas tobiko pretas.',
        image: './assets/products/nig-shrimp.jpg',
      },
      {
        id: 'nig-polvo',
        name: 'Polvo',
        pieces: '2 Pçs',
        price: 3.5,
        description: 'Polvo tenro finalizado com pasta de yuzu e rebentos de daikon.',
        image: './assets/products/nig-polvo.jpg',
      },
      {
        id: 'nig-carapau',
        name: 'Carapau',
        pieces: '2 Pçs',
        price: 3.99,
        description:
          'Carapau marinado em sal e vinagre de arroz, molho nikiri, folha de shiso e gengibre natural.',
        image: './assets/products/nig-carapau.jpg',
      },
      {
        id: 'nig-moriwase-6',
        name: 'Moriwase (Seleção do Chef)',
        pieces: '6 Pçs',
        price: 12.5,
        description: 'Seleção de 6 nigiris frescos escolhidos diariamente pelo sushiman.',
        image: './assets/products/nig-moriwase-6.jpg',
      },
      {
        id: 'nig-moriwase-12',
        name: 'Moriwase (Seleção do Chef)',
        pieces: '12 Pçs',
        price: 23.99,
        description: 'Seleção alargada de 12 nigiris de autor preparados pelo chef.',
        image: './assets/products/nig-moriwase-12.jpg',
      },
    ],
  },
  {
    id: 'vegetable-nigiri',
    title: 'Vegetable Nigiri',
    subtitle: 'Opções botânicas grelhadas e frescas',
    items: [
      {
        id: 'veg-shitake',
        name: 'Shitake Nigiri',
        pieces: '2 Pçs',
        price: 1.99,
        description: 'Cogumelos shitake salteados em manteiga, alga nori e togarashi.',
        image: './assets/products/veg-shitake.jpg',
      },
      {
        id: 'veg-cebolinha-avocado',
        name: 'Cebolinha Avocado Nigiri',
        pieces: '2 Pçs',
        price: 1.99,
        description: 'Abacate cremoso, pepino crocante, nori e sementes de sésamo.',
        image: './assets/products/veg-cebolinha-avocado.jpg',
      },
      {
        id: 'veg-mango',
        name: 'Mango Nigiri',
        pieces: '2 Pçs',
        price: 1.99,
        description: 'Pepino, alga nori, manga madura e sementes de sésamo.',
        image: './assets/products/veg-mango.jpg',
      },
      {
        id: 'veg-red-pepper',
        name: 'Red Pepper & Jalapeño Pickles',
        pieces: '2 Pçs',
        price: 2.5,
        description: 'Pimento vermelho assado com pickles de jalapeño.',
        image: './assets/products/veg-red-pepper.jpg',
      },
      {
        id: 'veg-tomato-shake',
        name: 'Tomato Shake',
        pieces: '2 Pçs',
        price: 2.5,
        description: 'Tomate preparado ao estilo shake com cebolinha e sementes de sésamo.',
        image: './assets/products/veg-tomato-shake.jpg',
      },
      {
        id: 'veg-kanpyo',
        name: 'Kanpyo Nigiri',
        pieces: '2 Pçs',
        price: 1.99,
        description: 'Kanpyo tradicional, cenoura grelhada e toque de togarashi.',
        image: './assets/products/veg-kanpyo.jpg',
      },
      {
        id: 'veg-asparagus',
        name: 'Asparagus',
        pieces: '2 Pçs',
        price: 1.99,
        description: 'Espargos verdes frescos com jalapeño e nori.',
        image: './assets/products/veg-asparagus.jpg',
      },
    ],
  },
  {
    id: 'gunkan',
    title: 'Gunkan',
    subtitle: 'Peças de autor com ovo de codorniz, trufa e foie gras',
    items: [
      {
        id: 'gun-salmon',
        name: 'Salmon Truffle & Codorniz',
        pieces: '2 Pçs',
        price: 4.5,
        description: 'Salmão fresco com ovo de codorniz e lâmina de trufa negra.',
        image: './assets/products/gun-salmon.jpg',
      },
      {
        id: 'gun-unagi',
        name: 'Unagi',
        pieces: '2 Pçs',
        price: 5.99,
        description: 'Enguia grelhada, salmão, molho teriyaki, pimenta sansho e cebolinha.',
        image: './assets/products/gun-unagi.jpg',
      },
      {
        id: 'gun-lirio',
        name: 'Lírio / White Fish',
        pieces: '2 Pçs',
        price: 5.99,
        description:
          'Peixe branco com caranguejo, cebola roxa cozinhada em whisky e tobiko vermelho.',
        image: './assets/products/gun-lirio.jpg',
      },
      {
        id: 'gun-salmon-foie',
        name: 'Salmon Uzura Foie Gras',
        pieces: '2 Pçs',
        price: 3.99,
        description: 'Salmão com abacate cremoso e ovas masago.',
        image: './assets/products/gun-salmon-foie.jpg',
      },
      {
        id: 'gun-atum-foie',
        name: 'Atum Uzura Foie Gras',
        pieces: '2 Pçs',
        price: 4.99,
        description: 'Atum com ovo de codorniz, foie gras, furikake e alho francês.',
        image: './assets/products/gun-atum-foie.jpg',
      },
      {
        id: 'gun-toro',
        name: 'Toro',
        pieces: '2 Pçs',
        price: 5.99,
        description: 'Barriga de atum toro com caviar, kizami e folha de shiso.',
        image: './assets/products/gun-toro.jpg',
      },
      {
        id: 'gun-ikura',
        name: 'Ikura',
        pieces: '2 Pçs',
        price: 5.99,
        description: 'Ovas de salmão ikura envolvidas em alga nori crocante.',
        image: './assets/products/gun-ikura.jpg',
      },
      {
        id: 'gun-moriwase-6',
        name: 'Moriwase (Seleção do Chef)',
        pieces: '6 Pçs',
        price: 12.99,
        description: 'Seleção de 6 gunkans especiais preparados pelo chef.',
        image: './assets/products/gun-moriwase-6.jpg',
      },
      {
        id: 'gun-moriwase-12',
        name: 'Moriwase (Seleção do Chef)',
        pieces: '12 Pçs',
        price: 24.5,
        description: 'Degustação de 12 gunkans premium selecionados pelo chef.',
        image: './assets/products/gun-moriwase-12.jpg',
      },
    ],
  },
  {
    id: 'combinados',
    title: 'Combinados',
    subtitle: 'Barcos e tábuas para partilhar ou saborear em degustação',
    items: [
      {
        id: 'comb-akemi',
        name: 'Akemi',
        pieces: '16 Pçs',
        price: 17.99,
        description:
          '2 pçs Sashimi, 3 pçs Nigiri, 3 pçs Gunkan, 4 pçs Hossomaki e 4 pçs California.',
        image: './assets/products/comb-akemi.jpg',
      },
      {
        id: 'comb-ayumi',
        name: 'Ayumi',
        pieces: '30 Pçs',
        price: 31.99,
        description:
          '6 pçs Hossomaki, 6 pçs Uramaki, 4 pçs Futomaki, 4 pçs Sashimi, 4 pçs Nigiri e 4 pçs Gunkan.',
        image: './assets/products/comb-ayumi.jpg',
      },
      {
        id: 'comb-mari',
        name: 'Mari',
        pieces: '50 Pçs',
        price: 49.99,
        description:
          '4 pçs Hossomaki, 8 pçs Uramaki, 8 pçs Masago, 6 pçs Futomaki, 6 pçs Sashimi, 6 pçs Nigiri, 6 pçs Gunkan e 6 pçs Ebi Uramaki.',
        image: './assets/products/comb-mari.jpg',
      },
    ],
  },
  {
    id: 'urumaki',
    title: 'Urumaki',
    subtitle: 'Rolos invertidos com combinações frescas e trufadas',
    items: [
      {
        id: 'uru-california-salmon',
        name: 'California Salmon',
        pieces: '8 Pçs',
        price: 9.99,
        description: 'Salmão, pepino, manga e sementes de sésamo.',
        image: './assets/products/uru-california-salmon.jpg',
      },
      {
        id: 'uru-sake-kanpyo',
        name: 'Sake Kanpyo',
        pieces: '8 Pçs',
        price: 9.99,
        description: 'Salmão fresco, kanpyo e pimenta togarashi.',
        image: './assets/products/uru-sake-kanpyo.jpg',
      },
      {
        id: 'uru-ebi-truffle',
        name: 'Ebi Truffle Special',
        pieces: '4 Pçs',
        price: 8.99,
        description:
          'Sem alga nori: pepino, salmão, camarão frito, maionese, togarashi, ovo de codorniz e lâmina de trufa no topo.',
        image: './assets/products/uru-ebi-truffle.jpg',
      },
      {
        id: 'uru-crab-special',
        name: 'Crab Special',
        pieces: '4 Pçs',
        price: 8.99,
        description:
          'Sem alga nori: caranguejo, salmão, togarashi, furikake e ovas tobiko.',
        image: './assets/products/uru-crab-special.jpg',
      },
      {
        id: 'uru-spicy-salmon',
        name: 'Spicy Salmon',
        pieces: '8 Pçs',
        price: 9.99,
        description:
          'Salmão, sriracha, espargo, abacate, maionese picante, jalapeño amarelo e tobiko.',
        image: './assets/products/uru-spicy-salmon.jpg',
      },
      {
        id: 'uru-rainbow-roll',
        name: 'Rainbow Roll',
        pieces: '8 Pçs',
        price: 9.99,
        description: 'Salmão, queijo Philadelphia, manga e ovas de salmão.',
        image: './assets/products/uru-rainbow-roll.jpg',
      },
      {
        id: 'uru-dragon-roll',
        name: 'Dragon Roll',
        pieces: '8 Pçs',
        price: 9.99,
        description: 'Salmão, abacate e pepino cobertos com seleção de peixe moriwase.',
        image: './assets/products/uru-dragon-roll.jpg',
      },
    ],
  },
  {
    id: 'hots',
    title: 'Hots',
    subtitle: 'Rolos quentes estaladiços servidos acabados de fritar',
    items: [
      {
        id: 'hot-hosso-salmao',
        name: 'Hosso Salmão',
        pieces: '10 Pçs',
        price: 11.99,
        description: 'Hossomaki quente panado em panko crocante com recheio de salmão.',
        image: './assets/products/hot-hosso-salmao.jpg',
      },
      {
        id: 'hot-futo-salmao',
        name: 'Futo Salmão',
        pieces: '10 Pçs',
        price: 12.99,
        description: 'Futomaki quente de salmão em crosta dourada e molho da casa.',
        image: './assets/products/hot-futo-salmao.jpg',
      },
      {
        id: 'hot-ebi-hosso',
        name: 'Ebi Hosso',
        pieces: '10 Pçs',
        price: 11.99,
        description: 'Hossomaki quente recheado com camarão suculento.',
        image: './assets/products/hot-ebi-hosso.jpg',
      },
      {
        id: 'hot-futo-ebi',
        name: 'Futo Ebi',
        pieces: '10 Pçs',
        price: 12.99,
        description: 'Futomaki quente generoso com camarão e acabamento crocante.',
        image: './assets/products/hot-futo-ebi.jpg',
      },
      {
        id: 'hot-hara-maki',
        name: 'Hara Maki',
        pieces: '8 Pçs',
        price: 10.99,
        description: 'Rolo quente especial da casa com textura crocante por fora.',
        image: './assets/products/hot-hara-maki.jpg',
      },
      {
        id: 'hot-primavera',
        name: 'Primavera',
        pieces: '8 Pçs',
        price: 10.99,
        description: 'Rolo quente leve e aromático servido em 8 peças.',
        image: './assets/products/hot-primavera.jpg',
      },
    ],
  },
  {
    id: 'poke',
    title: 'Poke',
    subtitle: 'Taças completas sobre base de arroz temperado e molhos da casa',
    items: [
      {
        id: 'poke-edamame-salmao',
        name: 'Edamame, Salmão Poke',
        price: 12.99,
        description:
          'Base de arroz, edamame, salmão fresco, sementes de sésamo e molho da casa.',
        image: './assets/products/poke-edamame-salmao.jpg',
      },
      {
        id: 'poke-salmao',
        name: 'Salmão Poke',
        price: 10.99,
        description:
          'Base de arroz, salmão, abacate, sunomono, sementes de sésamo e molho ponzu.',
        image: './assets/products/poke-salmao.jpg',
      },
      {
        id: 'poke-miss',
        name: 'Miss Poke',
        price: 12.99,
        description:
          'Base de arroz, salmão, abacate, cebola roxa, caju tostado, edamame e molho da casa.',
        image: './assets/products/poke-miss.jpg',
      },
      {
        id: 'poke-mix',
        name: 'Mix Poke',
        price: 12.99,
        description:
          'Base de arroz, mix de peixe fresco, mix veggie e molho da casa.',
        image: './assets/products/poke-mix.jpg',
      },
    ],
  },
  {
    id: 'sobremesa',
    title: 'Sobremesa',
    subtitle: 'Notas doces para encerrar a refeição',
    items: [
      {
        id: 'sob-cheesecake',
        name: 'Cheesecake de Frutas Vermelhas',
        price: 5.5,
        description: 'Cheesecake cremoso com coulis artesanal de frutos vermelhos.',
        image: './assets/products/sob-cheesecake.jpg',
      },
      {
        id: 'sob-toblerone',
        name: 'Toblerone Chocolate Cake',
        price: 5.5,
        description: 'Bolo rico de chocolate com notas de amêndoa e mel Toblerone.',
        image: './assets/products/sob-toblerone.jpg',
      },
    ],
  },
  {
    id: 'cocktails',
    title: 'Cocktails',
    subtitle: 'Mixologia de autor preparada no bar',
    items: [
      {
        id: 'cock-tasker',
        name: 'Tasker',
        price: 12.0,
        description: 'Nikita, ginger, clara de ovo, syrup e sumo de limão.',
        image: './assets/products/cock-tasker.jpg',
      },
      {
        id: 'cock-laragin',
        name: 'Laragin',
        price: 10.0,
        description:
          'Gin nº 3, sumo de laranja, menta, triplo seco, syrup e clara de ovo.',
        image: './assets/products/cock-laragin.jpg',
      },
      {
        id: 'cock-miss-sushi',
        name: 'Miss Sushi',
        price: 10.0,
        description:
          'Angostura, sumo de lima, vodka, ginger beer, gengibre e pimenta preta.',
        image: './assets/products/cock-miss-sushi.jpg',
      },
      {
        id: 'cock-miss-portuguesa',
        name: 'Miss Portuguesa',
        price: 10.0,
        description:
          'Vodka, ginjinha, morangos, syrup, champanhe, limão e manjericão.',
        image: './assets/products/cock-miss-portuguesa.jpg',
      },
      {
        id: 'cock-barba-negra',
        name: 'Barba Negra',
        price: 10.0,
        description:
          'Rum Burgal Añejo, chancela, triplo seco, maracujá, limão, syrup e erva príncipe.',
        image: './assets/products/cock-barba-negra.jpg',
      },
      {
        id: 'cock-st-margherita',
        name: 'St. Margherita',
        price: 12.0,
        description: 'Cuervo Tequila Silver, St. Germain, toranja, lima e syrup.',
        image: './assets/products/cock-st-margherita.jpg',
      },
    ],
  },
  {
    id: 'sangrias',
    title: 'Sangrias',
    subtitle: 'Servidas em jarro para partilhar à mesa',
    items: [
      {
        id: 'san-miss-sushi',
        name: 'Sangria Miss Sushi',
        pieces: 'Jarro',
        price: 27.0,
        description:
          'Sumo de líchia e fruta com Saké Otora (Big Junmai, mais ligeiro e seco), servido em jarro com pepino, maçã, gengibre ou canela.',
        image: './assets/products/san-miss-sushi.jpg',
      },
      {
        id: 'san-miss-portuguesa',
        name: 'Miss Portuguesa Sangria',
        pieces: 'Jarro',
        price: 24.0,
        description:
          'Morango, sumo de limão, syrup, manjericão, vodka, ginjinha e champanhe doce.',
        image: './assets/products/san-miss-portuguesa.jpg',
      },
      {
        id: 'san-barba-negra',
        name: 'Sangria Barba Negra',
        pieces: 'Jarro',
        price: 24.0,
        description:
          'Rum Burgal Añejo, chancela, triplo seco, polpa de maracujá, limão, syrup, erva príncipe e champanhe.',
        image: './assets/products/san-barba-negra.jpg',
      },
    ],
  },
  {
    id: 'bebidas',
    title: 'Cerveja & Bebidas',
    subtitle: 'Cervejas japonesas, nacionais, águas e refrigerantes',
    items: [
      {
        id: 'beb-sapporo',
        name: 'Sapporo',
        pieces: '500 ml',
        price: 4.99,
        description: 'Cerveja japonesa lager premium em garrafa de 500 ml.',
        image: './assets/products/beb-sapporo.jpg',
      },
      {
        id: 'beb-asahi',
        name: 'Asahi',
        price: 4.99,
        description: 'Cerveja japonesa Super Dry de final limpo e refrescante.',
        image: './assets/products/beb-asahi.jpg',
      },
      {
        id: 'beb-ginger-beer',
        name: 'Ginger Beer',
        price: 2.8,
        description: 'Cerveja artesanal de gengibre, fresca e levemente picante.',
        image: './assets/products/beb-ginger-beer.jpg',
      },
      {
        id: 'beb-sagres-33',
        name: 'Sagres 33 cl',
        price: 1.99,
        description: 'Cerveja portuguesa pilsener 33 cl.',
        image: './assets/products/beb-sagres-33.jpg',
      },
      {
        id: 'beb-sagres-mini',
        name: 'Sagres Mini',
        price: 1.99,
        description: 'Cerveja Sagres em formato mini.',
        image: './assets/products/beb-sagres-mini.jpg',
      },
      {
        id: 'beb-superbock-33',
        name: 'Super Bock 33 cl',
        price: 1.99,
        description: 'Cerveja portuguesa Super Bock 33 cl.',
        image: './assets/products/beb-superbock-33.jpg',
      },
      {
        id: 'beb-superbock-mini',
        name: 'Super Bock Mini',
        price: 1.39,
        description: 'Cerveja Super Bock em formato mini.',
        image: './assets/products/beb-superbock-mini.jpg',
      },
      {
        id: 'beb-imperial',
        name: 'Imperial',
        price: 2.2,
        description: 'Cerveja de pressão servida bem fresca.',
        image: './assets/products/beb-imperial.jpg',
      },
      {
        id: 'beb-caneca',
        name: 'Caneca',
        price: 3.0,
        description: 'Caneca de cerveja de pressão.',
        image: './assets/products/beb-caneca.jpg',
      },
      {
        id: 'beb-agua-500',
        name: 'Água 500 ml',
        price: 1.4,
        description: 'Água mineral natural 500 ml.',
        image: './assets/products/beb-agua-500.jpg',
      },
      {
        id: 'beb-agua-pedras',
        name: 'Água das Pedras / Limão',
        price: 2.2,
        description: 'Água gaseificada natural ou com aroma de limão.',
        image: './assets/products/beb-agua-pedras.jpg',
      },
      {
        id: 'beb-sumol',
        name: 'Sumol',
        price: 1.99,
        description: 'Refrigerante português com sumo de fruta.',
        image: './assets/products/beb-sumol.jpg',
      },
      {
        id: 'beb-latas',
        name: 'Lipton, 7Up, Fanta ou Coca-Cola',
        pieces: 'Lata',
        price: 2.2,
        description: 'Lipton (Manga, Pêssego, Limão), 7Up, Fanta ou Coca-Cola.',
        image: './assets/products/beb-latas.jpg',
      },
      {
        id: 'beb-compal',
        name: 'Compal',
        pieces: 'Manga / Laranja / F. Vermelhos',
        price: 2.2,
        description: 'Néctar de fruta nos sabores Manga, Laranja ou Frutos Vermelhos.',
        image: './assets/products/beb-compal.jpg',
      },
      {
        id: 'beb-energeticas',
        name: 'Red Bull / Monster',
        pieces: 'Lata',
        price: 2.99,
        description: 'Bebida energética em lata servida fresca.',
        image: './assets/products/beb-energeticas.jpg',
      },
    ],
  },
];

export function formatPrice(value: number): string {
  return `€${value.toFixed(2).replace('.', ',')}`;
}

export function buildWhatsAppUrl(message: string): string {
  return `https://wa.me/${RESTAURANT_INFO.whatsappDigits}?text=${encodeURIComponent(message)}`;
}
