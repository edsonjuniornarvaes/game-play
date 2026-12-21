# GamePlay

Aplicativo mobile (NLW Together, 2021) para conectar-se e organizar o momento de jogar com amigos: autenticação com Discord, lista de servidores do usuário, agendamento de partidas por categoria e compartilhamento de convite do servidor.

## Stack

- React Native 0.89 + React 19.3 + TypeScript
- Expo SDK 58 (`expo` 58.1.4)
- React Navigation 7 (stack)
- Async Storage (usuário e agendamentos locais)
- Axios (API do Discord), Expo WebBrowser (OAuth), Expo Google Fonts (Inter/Rajdhani)
- React Native SVG + svg-transformer, Gesture Handler, Linear Gradient

## Como rodar

Pré-requisitos: Node.js atual e o app Expo Go (ou emulador Android/iOS).

```bash
npm install
cp .env.example .env
npm start
```

Crie um app no portal de desenvolvedores do Discord para obter as credenciais e preencha o `.env` (variáveis públicas do Expo):

```env
EXPO_PUBLIC_REDIRECT_URI=
EXPO_PUBLIC_SCOPE=
EXPO_PUBLIC_RESPONSE_TYPE=
EXPO_PUBLIC_CLIENT_ID=
EXPO_PUBLIC_CDN_IMAGE=
```

## Scripts

| Script | O que faz |
| --- | --- |
| `npm start` | Inicia o Expo |
| `npm run android` / `npm run ios` / `npm run web` | Inicia o Expo na plataforma |
| `npm run typecheck` | `tsc --noEmit` |

## Estrutura

```
App.tsx                  # entrada: fontes, AuthProvider, rotas
app.json                 # configuração do Expo (scheme: gameplay)
src/
  assets/                # imagens e SVGs
  components/            # Appointment, Avatar, Background, Button, Category, Guild, Header, Profile etc.
  configs/database.ts    # chaves do Async Storage
  global/styles/theme.ts # tema (cores/fontes)
  hooks/auth.tsx         # contexto de autenticação Discord (OAuth2)
  routes/                # NavigationContainer + stack (Home, AppointmentCreate, AppointmentDetails)
  screens/               # SignIn, Home, Guilds, AppointmentCreate, AppointmentDetails
  services/api.ts        # cliente Axios para https://discord.com/api
  utils/categories.ts    # categorias de jogos
```

## Funcionalidades

- Autenticação social OAuth2 com Discord e perfil (username/avatar)
- Lista de servidores do Discord do usuário
- Agendamento de partidas com filtro por categoria
- Indicação de anfitrião/convidado, compartilhamento e redirecionamento para o servidor
- Logout

Layout original no [Figma](https://www.figma.com/file/0kv33XYjvOgvKGKHBaiR07/GamePlay-NLW-Together?node-id=58913%3A83).

## Status

Projeto de estudo (NLW Together, junho/2021), sem deploy em lojas. Em 2026-12-21 as dependências foram atualizadas de Expo SDK 41 para SDK 58 (React 19, React Native 0.89, React Navigation 7), removendo pacotes obsoletos (`expo-app-loading`, `babel-plugin-inline-dotenv`, `expo-random`, `@react-native-community/masked-view`) e migrando o login para `expo-web-browser` + variáveis `EXPO_PUBLIC_*`. O gerenciador de pacotes passa a ser o npm (`package-lock.json`); o `yarn.lock` antigo não é mais atualizado.

Validação nessa atualização: `npm install`, `npx tsc --noEmit` e `npx expo export --platform android` verdes. **O login real com Discord não foi testado** (exige credenciais próprias e aparelho/Expo Go); confira o fluxo OAuth e o `EXPO_PUBLIC_REDIRECT_URI` cadastrado no app do Discord antes de usar.

## Licença

MIT. Desenvolvido por Edson Junior de Andrade.
