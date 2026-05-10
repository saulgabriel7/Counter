# Counter App

Um aplicativo de contador minimalista e premium construído com **Expo**, **React Native**, **TypeScript** e **NativeWind**.

![Expo](https://img.shields.io/badge/expo-1C1E24?style=for-the-badge&logo=expo&logoColor=D0D0D0)
![React Native](https://img.shields.io/badge/react_native-%2320232a.svg?style=for-the-badge&logo=react&logoColor=%2361DAFB)
![TailwindCSS](https://img.shields.io/badge/tailwindcss-%2338B2AC.svg?style=for-the-badge&logo=tailwind-css&logoColor=white)

---

## Funcionalidades

- **Contagem Simples**: Incremento, decremento e reset.
- **Design System Flexível**: Tokens de cores, espaçamento e tipografia centralizados.
- **Modo Escuro Manual**: Alternância entre tema claro e escuro (Pure Black) persistente.
- **Haptic Feedback**: Resposta tátil em interações, com opção de desativar nos ajustes.
- **Persistência Local**: Suas preferências (tema e vibração) são salvas automaticamente.

## Como Executar

### Pré-requisitos
- Node.js instalado
- Expo Go no seu dispositivo móvel ou um simulador configurado

### Instalação
```bash
# Instale as dependências
npm install

# Inicie o Metro Bundler
npx expo start
```

## Arquitetura do Projeto

O projeto segue uma estrutura moderna separando a navegação da lógica de negócio:

```text
app/
├── _layout.tsx      # Configuração global, fontes e sincronização de tema
├── index.tsx        # Tela de Boas-vindas (Welcome)
├── counter.tsx      # Tela principal do Contador
└── settings.tsx     # Tela de Ajustes (Tema e Vibração)

src/
├── components/      # Componentes de UI reutilizáveis (CounterDisplay, ResetButton, etc.)
├── constants/       # Design Tokens (Cores, Spacing, Fontes)
├── hooks/           # Custom hooks (ex: useThemeColors para cores dinâmicas)
├── store/           # Estados globais com Zustand (Counter e Preferências)
└── utils/           # Utilitários globais (ex: triggerHaptic)
```

## Design System

As cores do aplicativo são baseadas em uma paleta premium:
- **Light**: Fundo Branco Puro e texto em Slate/Preto.
- **Dark**: Fundo Preto Puro e texto Branco para máximo contraste em telas OLED.
- **Accent**: Azul Vivo (#3b82f6) para ações principais.

## Tecnologias Utilizadas

- **Expo Router**: Navegação baseada em arquivos.
- **Zustand**: Gerenciamento de estado leve e rápido.
- **NativeWind (v4)**: Estilização com utilitários Tailwind no React Native.
- **Lucide React Native**: Ícones modernos e consistentes.
- **AsyncStorage**: Persistência de dados locais.

---
Desenvolvido por **Saul Gabriel** 
