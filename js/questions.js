// ============================================
// Quiz App — Question Bank
// Author: Layon Iaemori
// ============================================

const QUESTIONS = [
  // --- Ciência ---
  {
    category: 'science',
    text: 'Qual é o símbolo químico do ouro?',
    options: ['Go', 'Au', 'Ag', 'Or'],
    correct: 1
  },
  {
    category: 'science',
    text: 'Quantos ossos tem o corpo humano adulto?',
    options: ['198', '206', '215', '222'],
    correct: 1
  },
  {
    category: 'science',
    text: 'Qual planeta é conhecido como o planeta vermelho?',
    options: ['Vênus', 'Júpiter', 'Marte', 'Saturno'],
    correct: 2
  },
  {
    category: 'science',
    text: 'Qual é o gás mais abundante na atmosfera da Terra?',
    options: ['Oxigênio', 'Dióxido de carbono', 'Nitrogênio', 'Argônio'],
    correct: 2
  },
  {
    category: 'science',
    text: 'Em que temperatura (°C) a água ferve ao nível do mar?',
    options: ['90°C', '95°C', '100°C', '105°C'],
    correct: 2
  },
  // --- Geografia ---
  {
    category: 'geography',
    text: 'Qual é o maior país do mundo em área territorial?',
    options: ['China', 'Brasil', 'EUA', 'Rússia'],
    correct: 3
  },
  {
    category: 'geography',
    text: 'Qual é o rio mais longo do mundo?',
    options: ['Rio Nilo', 'Rio Amazonas', 'Rio Yang-Tsé', 'Rio Mississippi'],
    correct: 0
  },
  {
    category: 'geography',
    text: 'Qual é a capital da Austrália?',
    options: ['Sydney', 'Melbourne', 'Canberra', 'Brisbane'],
    correct: 2
  },
  {
    category: 'geography',
    text: 'Em qual continente fica o deserto do Saara?',
    options: ['Ásia', 'América do Sul', 'África', 'Oceania'],
    correct: 2
  },
  {
    category: 'geography',
    text: 'Qual é o menor país do mundo?',
    options: ['Mônaco', 'San Marino', 'Vaticano', 'Liechtenstein'],
    correct: 2
  },
  // --- Tecnologia ---
  {
    category: 'tech',
    text: 'O que significa a sigla "CPU"?',
    options: [
      'Central Processing Unit',
      'Computer Power Unit',
      'Central Program Utility',
      'Core Processing Unit'
    ],
    correct: 0
  },
  {
    category: 'tech',
    text: 'Em que ano foi fundada a empresa Apple?',
    options: ['1972', '1976', '1980', '1984'],
    correct: 1
  },
  {
    category: 'tech',
    text: 'Qual linguagem de programação é conhecida pela cobra como mascote?',
    options: ['Ruby', 'Perl', 'Python', 'Go'],
    correct: 2
  },
  {
    category: 'tech',
    text: 'O que significa "HTML"?',
    options: [
      'HyperText Markup Language',
      'HighText Machine Language',
      'Hyper Transfer Markup Language',
      'Home Tool Markup Language'
    ],
    correct: 0
  },
  {
    category: 'tech',
    text: 'Qual empresa criou o sistema operacional Android?',
    options: ['Apple', 'Microsoft', 'Samsung', 'Google'],
    correct: 3
  }
];
