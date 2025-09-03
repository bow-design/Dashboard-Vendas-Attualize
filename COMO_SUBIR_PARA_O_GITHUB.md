# Guia Completo para Subir o Projeto para o GitHub

Olá! Este guia foi criado para te ajudar a colocar o projeto completo no seu computador e, em seguida, enviá-lo para o GitHub. Siga os passos abaixo.

---

## Passo 1: Crie a Estrutura de Pastas no seu Computador

1.  Abra o seu explorador de arquivos (Finder no Mac, Explorador de Arquivos no Windows).
2.  Crie uma pasta principal para o projeto. Ex: `attualize-insights-dashboard`.
3.  Dentro dela, você irá recriar a estrutura de arquivos e pastas do projeto.

---

## Passo 2: Crie e Preencha Cada Arquivo

Agora, crie cada um dos arquivos no seu editor de código (como o VS Code) e cole o conteúdo correspondente do projeto.

---

## Passo 3: Criar um Repositório no GitHub

1.  Acesse sua conta no [GitHub](https://github.com/).
2.  Clique no ícone de `+` no canto superior direito e selecione **"New repository"**.
3.  Dê um nome ao repositório (ex: `attualize-insights-dashboard`).
4.  Marque a opção como **"Private"** (Privado).
5.  Clique em **"Create repository"**.

---

## Passo 4: Instalar Dependências e Enviar para o GitHub

Agora, use o seu terminal (ou CMD/PowerShell) para finalizar o processo.

1.  **Navegue até a pasta do projeto**:
    ```bash
    cd caminho/para/sua/pasta/attualize-insights-dashboard
    ```

2.  **Instale as dependências do projeto**:
    ```bash
    npm install
    ```

3.  **Inicie o repositório Git**:
    ```bash
    git init -b main
    ```

4.  **Adicione todos os arquivos**:
    ```bash
    git add .
    ```

5.  **Faça o primeiro "commit" (salve o estado inicial)**:
    ```bash
    git commit -m "Commit inicial do projeto Attualize Insights"
    ```

6.  **Conecte sua pasta ao repositório do GitHub**:
    *Copie a URL da página do seu repositório no GitHub. O comando será parecido com este (substitua com seus dados):*
    ```bash
    git remote add origin https://github.com/SEU_USUARIO/SEU_REPOSITORIO.git
    ```

7.  **Envie os arquivos**:
    ```bash
    git push -u origin main
    ```

E é isso! Após o último comando, seus arquivos estarão no GitHub.
