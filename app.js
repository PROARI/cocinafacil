const COOKBOOKS = {
  desayunos: {
    volume: 'Volumen 01 · Mañanas',
    title: 'Desayunos Fáciles y Nutritivos',
    image: 'FOTOS%20PORTADA/1%20Desayunos.jpg',
    width: 900,
    height: 600,
    alt: 'Portada del recetario 1: Desayunos',
    description:
      'Ideas variadas para comenzar la mañana con energía sin complicaciones, tanto en días laborales como en desayunos familiares de fin de semana.',
    highlights: [
      'Huevos al sartén, tortillas rellenas y tostadas crujientes',
      'Panqueques esponjosos, avena horneada y opciones sin azúcar refinada',
      'Desayunos listos en menos de 15 minutos con ingredientes básicos'
    ]
  },
  ensaladas: {
    volume: 'Volumen 02 · Frescura',
    title: 'Ensaladas y Bowls Completos',
    image: 'FOTOS%20PORTADA/2%20Ensaladas%20y%20bowls.jpg',
    width: 468,
    height: 359,
    alt: 'Portada del recetario 2: Ensaladas y bowls',
    description:
      'Platos frescos, equilibrados y saciantes que combinan texturas crujientes, proteínas prácticas y vinagretas hechas en casa.',
    highlights: [
      'Bowls completos ideales para llevar al trabajo o almuerzos ligeros',
      'Aderezos cremosos y vinagretas listas en 2 minutos',
      'Combinaciones balanceadas con vegetales, granos y proteínas'
    ]
  },
  vegetarianos: {
    volume: 'Volumen 03 · Vegetal',
    title: 'Platos Vegetarianos',
    image: 'FOTOS%20PORTADA/3%20Platos%20vegetarianos.jpg',
    width: 900,
    height: 600,
    alt: 'Portada del recetario 3: Platos vegetarianos',
    description:
      'Recetas llenas de color y sazón que convierten a las verduras, legumbres y hongos en los protagonistas del almuerzo o la cena.',
    highlights: [
      'Salteados aromáticos, curries suaves y gratinados al horno',
      'Hamburguesas vegetales y rellenos ricos en proteína vegetal',
      'Guarniciones versátiles que encantan incluso a los más pequeños'
    ]
  },
  pollo: {
    volume: 'Volumen 04 · Clásicos',
    title: 'Recetas Prácticas de Pollo',
    image: 'FOTOS%20PORTADA/4%20Pollo.jpg',
    width: 900,
    height: 1200,
    alt: 'Portada del recetario 4: Pollo',
    description:
      'El ingrediente favorito de la cocina diaria elevado con marinados sencillos, salsas cremosas y cocciones jugosas al sartén o al horno.',
    highlights: [
      'Pechugas tiernas en salsas caseras de ajo, hierbas y limón',
      'Muslos dorados al horno y preparaciones en una sola bandeja',
      'Ideas prácticas para aprovechar el menú semanal sin repetir sabores'
    ]
  },
  pescados: {
    volume: 'Volumen 05 · Del Mar',
    title: 'Pescados y Mariscos',
    image: 'FOTOS%20PORTADA/5%20Pescados%20y%20mariscos.jpg',
    width: 900,
    height: 600,
    alt: 'Portada del recetario 5: Pescados y mariscos',
    description:
      'Pierde el miedo a cocinar pescado en casa con tiempos exactos, técnicas limpias y acompañamientos frescos que realzan cada plato.',
    highlights: [
      'Filetes a la plancha dorados por fuera y jugosos por dentro',
      'Camarones al ajillo, arroces marineros y opciones cítricas',
      'Trucos sencillos para elegir, sazonar y servir pescado fresco'
    ]
  },
  carnes: {
    volume: 'Volumen 06 · Tradición',
    title: 'Carnes Jugosas y Guisos',
    image: 'FOTOS%20PORTADA/6%20Carnes.jpg',
    width: 900,
    height: 600,
    alt: 'Portada del recetario 6: Carnes',
    description:
      'Cortes a la plancha, albóndigas caseras y estofados tradicionales explicados con claridad para lograr carne suave y llena de sabor.',
    highlights: [
      'Sellado perfecto en sartén y salsas rápidas de reducción',
      'Guisos reconfortantes para compartir en reuniones familiares',
      'Opciones económicas con carne molida y cortes del día a día'
    ]
  },
  sopas: {
    volume: 'Volumen 07 · Cuchara',
    title: 'Sopas y Cremas Caseras',
    image: 'FOTOS%20PORTADA/7%20Sopas.jpg',
    width: 900,
    height: 1350,
    alt: 'Portada del recetario 7: Sopas',
    description:
      'Recetas cálidas y nutritivas pensadas para cenas ligeras, días frescos o cuando buscas un plato reconfortante en pocos pasos.',
    highlights: [
      'Cremas suaves de vegetales asados sin exceso de lácteos',
      'Caldos caseros rendidores con fideos, pollo o legumbres',
      'Consejos para preparar bases y congelar porciones prácticas'
    ]
  },
  pastas: {
    volume: 'Volumen 08 · Rendidores',
    title: 'Pastas y Cereales',
    image: 'FOTOS%20PORTADA/8%20Pastas%20y%20cereales.jpg',
    width: 900,
    height: 1350,
    alt: 'Portada del recetario 8: Pastas y cereales',
    description:
      'Desde pastas clásicas listas en 20 minutos hasta arroces especiados y platos con quinua que solucionan cualquier almuerzo.',
    highlights: [
      'Pastas al pesto, cremosas y horneadas para toda la familia',
      'Arroces salteados, risottos fáciles y platos con cereales',
      'Proporciones exactas de cocción para obtener resultados sueltos'
    ]
  },
  snacks: {
    volume: 'Volumen 09 · Entre Horas',
    title: 'Snacks Prácticos',
    image: 'FOTOS%20PORTADA/9%20Snacks.jpg',
    width: 900,
    height: 601,
    alt: 'Portada del recetario 9: Snacks',
    description:
      'Bocados crujientes, dips rápidos y opciones equilibradas para picar entre comidas, armar loncheras o recibir visitas.',
    highlights: [
      'Dips cremosos, chips horneados y bocaditos salados rápidos',
      'Barritas caseras, bolitas energéticas y opciones sin horno',
      'Alternativas prácticas para meriendas escolares y de oficina'
    ]
  },
  postres: {
    volume: 'Volumen 10 · Dulce Final',
    title: 'Postres Deliciosos',
    image: 'FOTOS%20PORTADA/10%20Postres.jpg',
    width: 900,
    height: 600,
    alt: 'Portada del recetario 10: Postres',
    description:
      'Dulces caseros pensados para lucirte después de comer o celebrar fechas especiales sin técnicas complicadas de pastelería.',
    highlights: [
      'Postres en vaso, mousses ligeros y tartas frías sin horno',
      'Clásicos familiares con medidas claras y paso a paso visual',
      'Ideas rápidas cuando tienes invitados de último momento'
    ]
  },
  panaderia: {
    volume: 'Volumen 11 · Horno',
    title: 'Panadería y Repostería',
    image: 'FOTOS%20PORTADA/11%20Panader%C3%ADa%20y%20reposter%C3%ADa.jpg',
    width: 900,
    height: 1349,
    alt: 'Portada del recetario 11: Panadería y repostería',
    description:
      'Disfruta del aroma a pan recién horneado en casa con recetas confiables de panes suaves, budines húmedos y galletas doradas.',
    highlights: [
      'Pan de molde casero, bollitos tiernos y masas sencillas',
      'Bizcochos esponjosos, muffins y galletas para acompañar el café',
      'Explicación clara de amasado, reposo y temperatura de horneado'
    ]
  },
  smoothies: {
    volume: 'Volumen 12 · Bebidas',
    title: '15 Smoothies Energéticos',
    image: 'FOTOS%20PORTADA/12%20Smoothies.jpg',
    width: 600,
    height: 800,
    alt: 'Portada del recetario 12: 15 Smoothies',
    description:
      'Quince combinaciones probadas de frutas, vegetales, semillas y bases cremosas para refrescarte y nutrirte en cuestión de minutos.',
    highlights: [
      'Batidos verdes suaves, tropicales y ricos en proteína natural',
      'Guía de proporciones para lograr textura cremosa al instante',
      'Opciones ideales para después de entrenar o tardes calurosas'
    ]
  }
};

// Category filtering
const filterButtons = document.querySelectorAll('.filter-pill');
const cards = document.querySelectorAll('#cookbooks-grid .card');
const filterStatus = document.getElementById('filter-status');

const CATEGORY_LABELS = {
  todos: 'Mostrando los 12 recetarios de la colección.',
  principales: 'Mostrando 4 recetarios de platos principales.',
  ligero: 'Mostrando 4 recetarios de desayunos, ensaladas y sopas.',
  dulce: 'Mostrando 4 recetarios de snacks, postres y bebidas.'
};

filterButtons.forEach((button) => {
  button.addEventListener('click', () => {
    const selected = button.dataset.filter;

    filterButtons.forEach((btn) => {
      const active = btn === button;
      btn.classList.toggle('is-active', active);
      btn.setAttribute('aria-pressed', String(active));
    });

    cards.forEach((card) => {
      const matches = selected === 'todos' || card.dataset.category === selected;
      card.hidden = !matches;
    });

    if (filterStatus) {
      filterStatus.textContent = CATEGORY_LABELS[selected] || '';
    }
  });
});

// Native <dialog> preview with closedby="any" fallback
const previewDialog = document.getElementById('ebook-preview-dialog');
const dialogImg = document.getElementById('dialog-img');
const dialogVolume = document.getElementById('dialog-volume');
const dialogTitle = document.getElementById('dialog-title');
const dialogDesc = document.getElementById('dialog-description');
const dialogHighlights = document.getElementById('dialog-highlights');

if (previewDialog) {
  document.querySelectorAll('.card-preview-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      const book = COOKBOOKS[btn.dataset.book];
      if (!book) return;

      dialogImg.src = book.image;
      dialogImg.alt = book.alt;
      dialogImg.width = book.width;
      dialogImg.height = book.height;
      dialogVolume.textContent = book.volume;
      dialogTitle.textContent = book.title;
      dialogDesc.textContent = book.description;

      dialogHighlights.replaceChildren(
        ...book.highlights.map((text) => {
          const li = document.createElement('li');
          li.textContent = text;
          return li;
        })
      );

      previewDialog.showModal();
    });
  });

  // Reset returnValue on close to avoid stale values across openings
  previewDialog.addEventListener('close', () => {
    previewDialog.returnValue = '';
  });

  // Light-dismiss fallback for browsers without <dialog closedby="any">
  if (!('closedBy' in HTMLDialogElement.prototype)) {
    const outside = (e, dialog) => {
      const r = dialog.getBoundingClientRect();
      return e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom;
    };
    let pressedOutside = false;
    previewDialog.addEventListener('pointerdown', (e) => {
      pressedOutside = outside(e, previewDialog);
    });
    previewDialog.addEventListener('pointerup', (e) => {
      if (pressedOutside && outside(e, previewDialog)) {
        previewDialog.close();
      }
    });
  }
}

