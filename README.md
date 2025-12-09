

## Como Executar o Projeto

Executando o aplicativo no dispositivo via Expo Go.

### Pré-requisitos

Ter o **Node.js** (versão LTS recomendada), **npm** (ou yarn) instalados e o aplicativo **Expo Go** instalado no seu celular (iOS ou Android).

### 1. Instalação das Dependências

Instalar todas as bibliotecas necessárias para o projeto. Use o comando com a flag para garantir o sucesso:

```bash
# Navegue até a pasta raiz do projeto no terminal
npm install --legacy-peer-deps

```
### 2. Instalação de Módulos Nativos Específicos

O projeto utiliza módulos nativos gerenciados pelo Expo (como o mapa e as telas de navegação). Instale-os separadamente:

```bash
# Dependências de Navegação e Telas
npx expo install react-native-screens react-native-safe-area-context

# Dependência do Mapa
npx expo install react-native-maps  
```

### 3. Iniciar o Servidor Expo

Inicie o servidor de desenvolvimento, limpando o cache do Metro Bundler para garantir que todas as configurações de módulo 
(como o mapa) sejam carregadas corretamente:

```bash
npx expo start -c
```

### 4. Abiri no celular
- Após executar o comando, um QR Code aparecerá no seu terminal (ou no navegador).

- Use a câmera do seu celular para escanear o QR Code.

O aplicativo deve compilar e carregar a tela de Calendário (que é a tela inicial definida no App.tsx) com o menu de abas na parte inferior.