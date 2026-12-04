# Nordeste Mar-e-Sol

Painel interativo em React + Vite para consultar em tempo real as condições climáticas e marítimas das principais praias do Nordeste brasileiro.

## 💡 Problemática
Dados meteorológicos e informações sobre altura de ondas costumam estar dispersos em diferentes plataformas. O objetivo foi centralizar esses indicadores em um painel rápido, visual e fácil de filtrar para quem planeja visitar o litoral nordestino.

## 🎯 Objetivo
Desenvolver uma aplicação responsiva e componentizada que consuma APIs públicas reais, trate estados de carregamento/erro/ausência de dados e ofereça filtros práticos para tomada de decisão.

## 🛠️ Tecnologias Utilizadas
- React 18+
- Vite
- JavaScript (ES6+)
- CSS3 (Grid, Flexbox e Media Queries)

## 🔌 API Utilizada
- [Open-Meteo Weather Forecast API](https://open-meteo.com/en/docs) (`GET /v1/forecast`)
- [Open-Meteo Marine Weather API](https://open-meteo.com/en/docs/marine-weather-api) (`GET /v1/marine`)

## ✨ Principais Funcionalidades
- Consulta simultânea de clima e ondas para 9 praias (uma de cada estado do Nordeste)
- Busca por nome da praia ou cidade
- Filtro por estado (UF) e filtro rápido para exibir apenas praias com mar calmo (< 0,8 m)
- Sistema de favoritos com persistência no `localStorage`
- Modal com detalhes atuais (sensação térmica, umidade, período das ondas) e previsão de 5 dias (máxima, mínima, índice UV e chuva)
- Tratamento visual para carregamento, falhas de rede e campos indisponíveis

## 🚀 Como Executar o Projeto
1. Clone o repositório:
   ```bash
   git clone [https://github.com/vanessaneres30/nordeste-mar-e-sol.git](https://github.com/vanessaneres30/nordeste-mar-e-sol.git)
2. Link. Site/App: https://nordeste-mar-e-sol-ecbr.vercel.app/
   
## 📄 Licença
Copyright (c) 2026 Vanessa Neres de Souza — Todos os direitos reservados.  
Consulte o arquivo [LICENSE](./LICENSE) para mais detalhes.
    

