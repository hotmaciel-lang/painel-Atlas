# 🌎 PAINEL ATLAS

Sistema web desenvolvido para centralizar consultas operacionais, gerenciamento de provedores, recursos internos e informações estratégicas em uma única plataforma.

---

# FUNCIONALIDADES

### Consulta de Provedores

Busca de provedores por:

* Cidade
* UF
* Nome
* CEP

### Integrações

* Supabase
* ViaCEP
* OpenStreetMap
* Leaflet

### Atlas AI

Assistente operacional integrado capaz de:

* Responder dúvidas sobre a plataforma
* Consultar informações do sistema
* Auxiliar usuários durante a operação
* Treinamento de novos funcionários

### Central de Links

* Cadastro de recursos
* Busca dinâmica
* Cópia rápida de URLs
* Abertura direta de links

### Cadastro de Provedores

* Inserção em tempo real
* Integração com Supabase
* Atualização instantânea da base de dados

### Mapa Interativo

* Geolocalização automática
* Busca por cidade ou CEP
* Exibição de cobertura
* Cálculo de proximidade

### Gestão Operacional

* Destaque para provedores VIP
* Gerente de contas
* Cobertura por UF
* Histórico de pesquisas

### Interface Moderna

* Tema escuro e claro
* Perfil de usuário
* Login integrado
* Dashboard operacional
* Relógio e status do sistema

---

# TECNOLOGIAS UTILIZADAS

* HTML5
* CSS3
* JavaScript (Vanilla)
* Supabase
* Leaflet.js
* ViaCEP API
* OpenStreetMap
* Nominatim
* API Gemini

---

# ESTRUTURA DO PROJETO

```text
Painel-Atlas/
│
├── index.html
├── style.css
├── app.js
├── config.example.js
│
├── assets/
│   ├── logo-atlas.png
│   └── logo-atlas-claro.png
│
└── README.md
```

---

# BANCO DE DADOS

## Tabela: provedores

```text
nome
whatsapp
whatsapp_gc
link_web
ufs
cidade
latitude
longitude
```

## Tabela: links

```text
titulo
url
categoria
descricao
favorito
```

## Tabela: usuarios

```text
nome
email
cargo
avatar_url
```

---

# OBJETIVO

Centralizar informações operacionais, otimizar consultas e facilitar processos através de uma plataforma moderna, intuitiva e integrada à nuvem.

---

# PRINCIPAIS RECURSOS

* Autenticação de usuários
* Dashboard operacional
* Busca inteligente
* Geolocalização
* Centralização de recursos
* Assistente virtual Atlas AI
* Integração com banco de dados em nuvem

---

# AUTOR

**Davi Santos Maciel**

Projeto desenvolvido para fins de estudo, aceleração de tarefas, evolução profissional e demonstração de competências em desenvolvimento web, integração com APIs e sistemas de gestão operacional.
