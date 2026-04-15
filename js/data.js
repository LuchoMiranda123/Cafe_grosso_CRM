/* ================================================
   ATC – Mock Data
   ================================================ */

const mockData = [
  {
    id: 'c1',
    customerName: 'Juan Pérez',
    phone: '+51 987 654 321',
    status: 'resuelto',
    statusLabel: 'Resuelto (IA)',
    topic: 'Horarios y Ubicación',
    channel: 'WhatsApp',
    lastTime: '10:05 AM',
    tags: ['Horario', 'Ubicación', 'Frecuente'],
    owner: 'Agente IA',
    rule: 'Consulta frecuente de menú principal. Resuelta automáticamente.',
    leadStatus: 'cerrado',
    messages: [
      { sender: 'customer', text: 'Hola, buenos días. Quería saber en qué horario atienden y dónde están ubicados.', time: '10:02 AM' },
      { sender: 'ai', text: '¡Hola Juan! Gracias por escribir a ATC. 😊 Nuestro horario de atención es de Lunes a Domingo de 7:30 AM a 9:00 PM. Nos encontramos en Av. La Marina 1234, San Miguel. ¡Te esperamos para disfrutar de un buen café y medialunas!', time: '10:02 AM' },
      { sender: 'customer', text: 'Genial, muchas gracias. Pasaré más tarde.', time: '10:04 AM' },
      { sender: 'ai', text: '¡Excelente! Aquí te esperamos. Que tengas un gran día.', time: '10:05 AM' }
    ],
    timeline: [
      { time: '10:02 AM', text: 'Lead entra por WhatsApp.' },
      { time: '10:02 AM', text: 'IA responde automáticamente (FAQ).' },
      { time: '10:05 AM', text: 'Conversación marcada como Resuelta.' }
    ]
  },
  {
    id: 'c2',
    customerName: 'María Gómez',
    phone: '+51 999 888 777',
    status: 'curso',
    statusLabel: 'En curso (IA)',
    topic: 'Disponibilidad de productos',
    channel: 'Web Chat',
    lastTime: '10:20 AM',
    tags: ['Producto', 'Medialunas', 'Café'],
    owner: 'Agente IA',
    rule: 'Consulta de stock. Mantener en IA hasta intención de pago.',
    leadStatus: 'interesado',
    messages: [
      { sender: 'customer', text: 'Hola, ¿tienen disponibilidad de medialunas de manteca ahora mismo? ¿Y hacen combos con capuccino?', time: '10:18 AM' },
      { sender: 'ai', text: '¡Hola María! Sí, tenemos medialunas de manteca recién horneadas listas para ti. 🥐☕ Y sí, contamos con el "Combo Porteño" que incluye 2 medialunas + 1 Capuccino tradicional por S/ 18. ¿Te gustaría reservar un pedido para recoger?', time: '10:18 AM' },
      { sender: 'customer', text: 'Suena bien, ¿qué otros postres tienen?', time: '10:20 AM' }
    ],
    timeline: [
      { time: '10:18 AM', text: 'Lead entra por Web Chat.' },
      { time: '10:18 AM', text: 'IA identifica intención de producto y ofrece combo.' },
      { time: '10:20 AM', text: 'Cliente consulta catálogo extendido.' }
    ]
  },
  {
    id: 'c3',
    customerName: 'Carlos Ruiz',
    phone: '+51 912 345 678',
    status: 'resuelto',
    statusLabel: 'Orientado (IA)',
    topic: 'Consulta de Delivery',
    channel: 'WhatsApp',
    lastTime: '09:45 AM',
    tags: ['Delivery', 'Logística'],
    owner: 'Agente IA',
    rule: 'Regla de negocio: No hay delivery propio. Orientar a apps de terceros.',
    leadStatus: 'cerrado',
    messages: [
      { sender: 'customer', text: 'Buenos días, ¿hacen delivery a Magdalena? Quiero unas empanadas de carne.', time: '09:40 AM' },
      { sender: 'ai', text: '¡Hola Carlos! Por el momento no contamos con motorizado propio para delivery directo. Sin embargo, puedes encontrarnos en las aplicaciones de Rappi y PedidosYa para envíos a Magdalena, o si prefieres, puedes hacer tu pedido por aquí y pasar a recogerlo en nuestra tienda en San Miguel. ¿Cómo prefieres proceder?', time: '09:41 AM' },
      { sender: 'customer', text: 'Ah ok, lo pido por Rappi mejor. Gracias.', time: '09:44 AM' },
      { sender: 'ai', text: '¡Perfecto Carlos! Búscanos como "ATC - Sabores Argentinos" en Rappi. ¡Que disfrutes tus empanadas!', time: '09:45 AM' }
    ],
    timeline: [
      { time: '09:40 AM', text: 'Consulta de delivery recibida.' },
      { time: '09:41 AM', text: 'IA aplica regla de redirección a Apps.' },
      { time: '09:45 AM', text: 'Cliente derivado a Rappi exitosamente.' }
    ]
  },
  {
    id: 'c4',
    customerName: 'Empresa X (Ana)',
    phone: '+51 955 444 333',
    status: 'escalado',
    statusLabel: 'Escalado',
    topic: 'Pedido Grande Corporativo',
    channel: 'WhatsApp',
    lastTime: '10:25 AM',
    tags: ['Pedido Grande', 'Catering', 'B2B'],
    owner: 'Humano (Pendiente)',
    rule: 'CRÍTICO: Detección de "evento" o "oficina" y volumen grande. Escalar inmediatamente para atención personalizada.',
    leadStatus: 'escalado',
    messages: [
      { sender: 'customer', text: 'Hola, somos una oficina cerca de su local. Queremos hacer un pedido para un desayuno corporativo mañana.', time: '10:22 AM' },
      { sender: 'customer', text: 'Serían unas 5 docenas de facturas surtidas, 20 empanadas de pollo y 10 termos de café. ¿Hacen ese tipo de pedidos?', time: '10:23 AM' },
      { sender: 'ai', text: '¡Hola Ana! Qué gusto saludarte. Sí, por supuesto, atendemos pedidos corporativos con mucho gusto. 🥐☕', time: '10:23 AM' },
      { sender: 'system', text: '--- El agente IA detectó un "Pedido Grande". Escalamiento automático activado. ---', time: '10:23 AM' },
      { sender: 'ai', text: 'Para coordinar los detalles de cantidades, presentación y asegurar que todo salga perfecto para tu evento, te derivo en este momento con un asesor de nuestro equipo corporativo.', time: '10:23 AM' },
      { sender: 'human', text: 'Hola Ana, soy Diego, encargado de ventas corporativas. Excelente elección. Te paso nuestro catálogo especial para oficinas y coordinamos el horario de recojo para mañana a primera hora. ¿Tienen alguna restricción alimentaria?', time: '10:25 AM' }
    ],
    timeline: [
      { time: '10:22 AM', text: 'Lead corporativo detectado.' },
      { time: '10:23 AM', text: 'IA procesa palabras clave: "oficina", "docenas", "evento".' },
      { time: '10:23 AM', text: 'Caso escalado a asesor de ventas.' },
      { time: '10:25 AM', text: 'Humano (Diego) toma el control de la conversación.' }
    ]
  },
  {
    id: 'c5',
    customerName: 'Luis Torres',
    phone: '+51 922 111 000',
    status: 'escalado',
    statusLabel: 'Esperando Pago',
    topic: 'Intención de Pago',
    channel: 'WhatsApp',
    lastTime: '10:30 AM',
    tags: ['Pago', 'Cierre', 'Alta Intención'],
    owner: 'Humano (Ventas)',
    rule: 'ESCALAMIENTO POSTVENTA: El cliente confirmó el pedido y solicitó método de pago. El humano debe enviar link o Yape/Plin y coordinar entrega/recojo.',
    leadStatus: 'escalado',
    messages: [
      { sender: 'customer', text: 'Quiero 1 docena de empanadas de carne cortada a cuchillo y 4 cafés americanos.', time: '10:26 AM' },
      { sender: 'ai', text: '¡Excelente elección Luis! 🥟☕ Resumo tu pedido: 1 Docena de Empanadas de Carne y 4 Cafés Americanos. El total sería de S/ 115. ¿Confirmas el pedido para prepararlo?', time: '10:26 AM' },
      { sender: 'customer', text: 'Sí, confirmo. ¿Cómo les pago? Voy a pasar a recogerlo en 30 minutos.', time: '10:28 AM' },
      { sender: 'system', text: '--- Intención de pago detectada. Derivando a asesor para cierre seguro. ---', time: '10:28 AM' },
      { sender: 'ai', text: '¡Perfecto Luis! Para procesar tu pago de forma segura y confirmar que tu pedido estará listo a tiempo, te conecto con un miembro de nuestro equipo en caja.', time: '10:28 AM' },
      { sender: 'human', text: '¡Hola Luis! Soy Valeria de caja. Tu pedido ya está pasando a cocina. Puedes pagarnos por Yape al número 999111222 o te genero un link de pago con tarjeta. ¿Qué prefieres?', time: '10:30 AM' }
    ],
    timeline: [
      { time: '10:26 AM', text: 'IA toma el pedido correctamente.' },
      { time: '10:28 AM', text: 'Cliente confirma y pide métodos de pago.' },
      { time: '10:28 AM', text: 'Escalamiento de postventa activado por seguridad.' },
      { time: '10:30 AM', text: 'Caja (Valeria) asume para cobro y coordinación.' }
    ]
  }
];
