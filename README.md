# Dashboard de Status de ATMs/Agências - Moçambique

![Dashboard Overview](./dashboard_overview.png)

## Sobre o Projeto

Este projeto é um sistema de monitoramento em tempo real do status de ATMs e agências bancárias em Moçambique, desenvolvido com React e TypeScript. O dashboard oferece uma visão abrangente do funcionamento da infraestrutura bancária nacional, permitindo o acompanhamento de uptime, identificação de problemas e análise de performance por região e instituição financeira.

### Objetivos

- **Monitoramento em Tempo Real**: Acompanhar o status operacional de ATMs e agências em todo o país
- **Análise Geográfica**: Visualizar a distribuição e performance por província
- **Gestão de Incidentes**: Identificar e rastrear problemas operacionais
- **Relatórios de Performance**: Gerar insights sobre uptime e disponibilidade dos serviços

##  Funcionalidades

### Dashboard Principal
- **Visão Geral**: Estatísticas gerais com total de equipamentos, status online/offline e uptime médio
- **Gráficos Interativos**: Visualização da distribuição por status e análise por província
- **Filtros Avançados**: Filtragem por banco, província e status operacional
- **Atualizações em Tempo Real**: Dados atualizados automaticamente

### Análises Detalhadas
- **Performance por Banco**: Comparação de uptime entre diferentes instituições
- **Alertas Recentes**: Lista de problemas identificados com timestamps
- **Histórico de Incidentes**: Rastreamento de problemas ao longo do tempo

### Gestão de Equipamentos
- **Lista Completa**: Tabela detalhada com todos os ATMs e agências
- **Informações Técnicas**: Modelo, data de instalação e histórico de manutenção
- **Status Visual**: Indicadores coloridos e barras de progresso para uptime

## Tecnologias Utilizadas

### Frontend
- **React 18**: Framework principal para interface do usuário
- **TypeScript**: Tipagem estática para maior robustez do código
- **Tailwind CSS**: Framework CSS para estilização responsiva
- **Vite**: Bundler moderno para desenvolvimento rápido

### Componentes e Bibliotecas
- **shadcn/ui**: Componentes de interface modernos e acessíveis
- **Recharts**: Biblioteca para gráficos e visualizações de dados
- **Lucide React**: Ícones SVG otimizados
- **React Router**: Navegação entre páginas (preparado para expansão)

### Dados e Estado
- **Context API**: Gerenciamento de estado da aplicação
- **JSON Mock Data**: Dados simulados realistas para demonstração
- **Local Storage**: Persistência de preferências do usuário

## Contexto Moçambicano

### Bancos Incluídos
- Millennium BIM
- Standard Bank
- BCI (Banco Comercial e de Investimentos)
- Banco Terra
- FNB Moçambique
- Ecobank
- Absa Bank
- Banco Único

### Cobertura Geográfica
O sistema monitora equipamentos em todas as 11 províncias de Moçambique:
- **Maputo** (Cidade e Província)
- **Gaza**
- **Inhambane**
- **Sofala**
- **Manica**
- **Tete**
- **Zambézia**
- **Nampula**
- **Cabo Delgado**
- **Niassa**

## Estrutura de Dados

### ATMs e Agências
```json
{
  "id": "ATM001",
  "banco": "Millennium BIM",
  "tipo": "ATM",
  "provincia": "Maputo",
  "cidade": "Maputo",
  "endereco": "Av. 25 de Setembro, 420",
  "coordenadas": [-25.9692, 32.5732],
  "status": "online",
  "uptime": 98.5,
  "ultimaVerificacao": "2025-01-21T10:30:00Z",
  "problemas": [],
  "modelo": "NCR SelfServ 84",
  "instalacao": "2023-03-15"
}
```

### Estatísticas Gerais
```json
{
  "total_equipamentos": 20,
  "online": 14,
  "offline": 4,
  "manutencao": 2,
  "uptime_medio": 92.8,
  "incidentes_hoje": 8,
  "tempo_medio_resolucao": "2.5 horas"
}
```

##  Como Executar

### Pré-requisitos
- Node.js 18+ 
- npm ou pnpm
- Git

### Instalação

1. **Clone o repositório**
```bash
git clone https://github.com/seu-usuario/dashboard-atms-mocambique.git
cd dashboard-atms-mocambique
```

2. **Instale as dependências**
```bash
npm install
# ou
pnpm install
```

3. **Execute o projeto**
```bash
npm run dev
# ou
pnpm run dev
```

4. **Acesse no navegador**
```
http://localhost:5173
```

### Scripts Disponíveis

```bash
# Desenvolvimento
npm run dev

# Build para produção
npm run build

# Preview da build
npm run preview

# Linting
npm run lint
```

## Estrutura do Projeto

```
dashboard-atms-mocambique/
├── public/
│   └── favicon.ico
├── src/
│   ├── assets/
│   │   ├── atms_data.json
│   │   ├── agencias_data.json
│   │   └── historico_data.json
│   ├── components/
│   │   ├── ui/
│   │   ├── Dashboard.jsx
│   │   └── Sidebar.jsx
│   ├── hooks/
│   ├── lib/
│   ├── App.jsx
│   ├── App.css
│   ├── index.css
│   └── main.jsx
├── components.json
├── package.json
├── tailwind.config.js
├── vite.config.js
└── README.md
```

##  Design e UX

### Princípios de Design
- **Clareza Visual**: Interface limpa com hierarquia clara de informações
- **Responsividade**: Adaptação perfeita para desktop, tablet e mobile
- **Acessibilidade**: Cores contrastantes e navegação por teclado
- **Performance**: Carregamento rápido e transições suaves

### Paleta de Cores
- **Verde (#10b981)**: Status online e métricas positivas
- **Vermelho (#ef4444)**: Status offline e alertas críticos
- **Amarelo (#f59e0b)**: Status de manutenção e avisos
- **Azul (#3b82f6)**: Elementos de interface e dados neutros
- **Cinza**: Texto secundário e elementos de suporte

##  Métricas e KPIs

### Indicadores Principais
- **Uptime Geral**: Percentual de disponibilidade de todos os equipamentos
- **Taxa de Incidentes**: Número de problemas por período
- **Tempo de Resolução**: Média de tempo para resolver problemas
- **Distribuição Geográfica**: Performance por província e cidade

### Alertas e Notificações
- **Crítico**: Equipamentos offline por mais de 1 hora
- **Aviso**: Uptime abaixo de 90%
- **Informativo**: Manutenções programadas
- **Tendências**: Padrões de degradação de performance

##  Configuração e Personalização

### Variáveis de Ambiente
```env
VITE_API_URL=http://localhost:3000/api
VITE_UPDATE_INTERVAL=30000
VITE_ALERT_THRESHOLD=90
```

### Customização de Temas
O projeto utiliza CSS custom properties para fácil customização:

```css
:root {
  --primary-color: #3b82f6;
  --success-color: #10b981;
  --warning-color: #f59e0b;
  --danger-color: #ef4444;
}
```

##  Deploy e Produção

### Build para Produção
```bash
npm run build
```

### Deploy Automático
O projeto está configurado para deploy automático em:
- **Vercel**: Deploy contínuo via GitHub
- **Netlify**: Build automático em push
- **GitHub Pages**: Hospedagem estática

### Variáveis de Produção
```bash
# Build otimizada
VITE_NODE_ENV=production
VITE_API_URL=https://api.dashboard-atms.co.mz
```

##  Testes

### Testes Unitários
```bash
npm run test
```

### Testes de Integração
```bash
npm run test:integration
```

### Testes E2E
```bash
npm run test:e2e
```

##  Documentação Técnica

### Arquitetura
O projeto segue uma arquitetura baseada em componentes com separação clara de responsabilidades:

- **Componentes de UI**: Elementos reutilizáveis da interface
- **Hooks Customizados**: Lógica de negócio encapsulada
- **Serviços**: Comunicação com APIs e manipulação de dados
- **Utils**: Funções auxiliares e formatação

### Padrões de Código
- **ESLint**: Linting automático para qualidade de código
- **Prettier**: Formatação consistente
- **TypeScript**: Tipagem estática para maior robustez
- **Conventional Commits**: Padronização de commits

##  Contribuição

### Como Contribuir
1. Fork o projeto
2. Crie uma branch para sua feature (`git checkout -b feature/AmazingFeature`)
3. Commit suas mudanças (`git commit -m 'Add some AmazingFeature'`)
4. Push para a branch (`git push origin feature/AmazingFeature`)
5. Abra um Pull Request

### Diretrizes
- Siga os padrões de código estabelecidos
- Adicione testes para novas funcionalidades
- Atualize a documentação quando necessário
- Mantenha commits pequenos e focados

##  Licença

Este projeto está sob a licença MIT. Veja o arquivo [LICENSE](LICENSE) para mais detalhes.

##  Autor
**Desenvolvedor Moçambicano**
- GitHub: (https://github.com/GracioKabongo)
- Email: graciolumbala01@gmail.com

##  Agradecimentos

- Comunidade React por ferramentas incríveis
- Bancos moçambicanos pela inspiração do projeto
- Contribuidores open source das bibliotecas utilizadas

---

**Desenvolvido com coração em Moçambique para a comunidade bancária nacional**

