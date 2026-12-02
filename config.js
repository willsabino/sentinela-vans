window.SITE = {
  nome: "Sentinela Vans",

  whatsapp: {
    numero: "5531992070508", // só dígitos: 55 + DDD + número
    mensagem: "Olá! Tenho transporte escolar e quero conhecer o Sentinela Vans.",
  },

  contato: {
    email: "willsabino@gmail.com", // recebe os pedidos do piloto (ativar o FormSubmit no 1º envio)
    // Opcional: chave do Web3Forms (https://web3forms.com). Se vazio, usa FormSubmit.
    web3formsChave: "",
    assunto: "Novo pedido de piloto pelo site Sentinela Vans",
  },

  frames: {
    total: 120,
    desktop: "assets/frames/desktop/f_{n}.webp",
    mobile: "assets/frames/mobile/f_{n}.webp",
    // Celular: pontos horizontais (0 a 1) que ficam no centro da tela, distribuídos do 1º ao último frame.
    // O vídeo começa na porta da van (centro) e termina na leitora (à direita).
    focoCelular: [0.5, 0.74, 0.74],
  },
};
