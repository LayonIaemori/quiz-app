# Contribuindo com o Quiz App

## Como contribuir

1. Fork este repositório
2. Crie uma branch: `git checkout -b feat/nova-categoria`
3. Adicione suas perguntas em `js/questions.js` seguindo o formato existente
4. Commit: `git commit -m 'feat: add historia category questions'`
5. Push e abra um Pull Request

## Adicionando novas perguntas

```javascript
{
  category: 'historia', // nova categoria
  text: 'Sua pergunta aqui?',
  options: ['Opção A', 'Opção B', 'Opção C', 'Opção D'],
  correct: 0 // índice da resposta correta (0-3)
}
```

## Ideias de contribuição
- [ ] Novas categorias (História, Esportes, Cinema, Música)
- [ ] Timer por pergunta
- [ ] Placar com localStorage
- [ ] Modo multiplayer local
- [ ] Animações de transição
