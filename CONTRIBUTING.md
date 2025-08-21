# Guia de Contribuição

Obrigado pelo interesse em contribuir para o Dashboard de ATMs/Agências de Moçambique! Este documento fornece diretrizes para contribuições ao projeto.

## 🚀 Como Começar

### Pré-requisitos
- Node.js 18 ou superior
- Git
- Conhecimento básico de React e TypeScript

### Configuração do Ambiente
1. Fork o repositório
2. Clone seu fork localmente
3. Instale as dependências: `npm install`
4. Execute o projeto: `npm run dev`

## 📋 Tipos de Contribuição

### 🐛 Reportar Bugs
- Use o template de issue para bugs
- Inclua steps para reproduzir o problema
- Adicione screenshots se aplicável
- Especifique o ambiente (OS, browser, versão)

### 💡 Sugerir Funcionalidades
- Use o template de issue para features
- Descreva o problema que a feature resolve
- Proponha uma solução detalhada
- Considere alternativas

### 🔧 Contribuições de Código
- Siga os padrões de código estabelecidos
- Adicione testes para novas funcionalidades
- Atualize a documentação quando necessário
- Mantenha commits pequenos e focados

## 📝 Padrões de Código

### JavaScript/TypeScript
- Use TypeScript para novos arquivos
- Siga as regras do ESLint configurado
- Use nomes descritivos para variáveis e funções
- Adicione comentários para lógica complexa

### CSS/Styling
- Use Tailwind CSS classes quando possível
- Mantenha consistência com o design system
- Teste responsividade em diferentes tamanhos de tela

### Commits
Siga o padrão Conventional Commits:
```
feat: adiciona filtro por data no dashboard
fix: corrige cálculo de uptime
docs: atualiza README com novas instruções
style: ajusta espaçamento dos cards
refactor: reorganiza estrutura de componentes
test: adiciona testes para componente Sidebar
```

## 🧪 Testes

### Executar Testes
```bash
npm run test          # Testes unitários
npm run test:watch    # Modo watch
npm run test:coverage # Com coverage
```

### Escrever Testes
- Teste componentes críticos
- Use React Testing Library
- Foque em comportamento, não implementação
- Mantenha testes simples e legíveis

## 📚 Documentação

### README
- Mantenha instruções atualizadas
- Adicione exemplos de uso
- Documente novas funcionalidades

### Comentários no Código
- Explique o "porquê", não o "como"
- Use JSDoc para funções complexas
- Mantenha comentários atualizados

## 🔄 Processo de Review

### Pull Requests
1. Crie uma branch descritiva
2. Faça commits pequenos e focados
3. Atualize testes e documentação
4. Abra PR com descrição detalhada

### Checklist do PR
- [ ] Código segue os padrões estabelecidos
- [ ] Testes passam localmente
- [ ] Documentação atualizada
- [ ] Screenshots para mudanças visuais
- [ ] Sem conflitos com main branch

## 🌟 Reconhecimento

Contribuidores são reconhecidos:
- Lista de contribuidores no README
- Menção em releases
- Badge de contributor no perfil

## 📞 Suporte

Dúvidas sobre contribuição:
- Abra uma issue com label "question"
- Entre em contato via email
- Participe das discussões no GitHub

## 📄 Código de Conduta

Este projeto segue o [Contributor Covenant](https://www.contributor-covenant.org/). Esperamos que todos os participantes sigam estas diretrizes para manter um ambiente acolhedor e inclusivo.

---

Obrigado por contribuir para o desenvolvimento da infraestrutura bancária digital de Moçambique! 🇲🇿

