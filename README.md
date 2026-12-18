🌐 **Idioma / Language:** **🇧🇷 Português** | [🇺🇸 English](README.en.md)


# 📺 Simulador de TV Analógica & Satélite Banda C (1993)

![Exemplo 1](preview1.png)

![Exemplo 2](preview2.png)

Simulador em tempo real de sinais de TV analógica (NTSC/VHS) e interferência solar em satélite Banda C (*Sun Outage*), desenvolvido com WebGL 2, Web Audio API e Electron.

## ✨ Recursos
- **Física de Sinal NTSC (YIQ):** Sangramento de cor, suavidade de fita VHS e ruído de cabeçote na borda inferior.
- **Trânsito Solar (Sun Outage):** Traços horizontais FM (*sparkles*) com intensidade progressiva de 0% a 100%.
- **Áudio Analógico em Tempo Real:** Distorção não-linear e estalos impulsivos FM sincronizados com o nível de interferência.
- **Múltiplos Canais ao Vivo:** Carregue vários vídeos `.mp4` simultaneamente; eles continuam rodando sem resetar ao trocar de canal.
- **Gravação Direta:** Exporte o vídeo e o áudio processados direto pelo aplicativo.

## 🎮 Atalhos
- **`H`**: Ocultar / Mostrar painel de controle
- **`Seta ↑` / `Seta ↓`**: Trocar de canal

## 💻 Requisitos do Sistema

| Componente | Windows (PC / Notebook) | Android (Smartphone / Tablet) |
| :--- | :--- | :--- |
| **Sistema Operacional** | Windows 10 (64-bit, v1809+) ou Windows 11 | Android 8.0 (Oreo) ou superior |
| **Processador** | Intel Core i3 / Core 3 ou AMD Ryzen 3+ | Quad-Core 1.8 GHz ou superior |
| **Memória RAM** | 8 GB (recomendado para múltiplos canais ao vivo) | 3 GB ou superior (4 GB+ recomendado) |
| **Gráficos (GPU)** | Qualquer placa integrada ou dedicada com suporte a **DirectX 11 / WebGL 2.0** | GPU com suporte a **OpenGL ES 3.0 / WebGL 2.0** e *Android System WebView* atualizado |
| **Armazenamento** | ~250 MB livres (mais espaço para seus vídeos `.mp4`) | ~30 MB livres (mais espaço para seus vídeos `.mp4`) |

## 🛠️ Créditos e Uso de Inteligência Artificial
Em respeito à transparência no desenvolvimento de software, este projeto foi construído em colaboração entre direção humana e IA:

- **Idealização, Direção Criativa & Testes:** YTMZ — definição dos requisitos técnicos, curadoria de referências reais de *Sun Outage* (1993), validação visual/sonora quadro a quadro e testes de desempenho.
- **Assistência de Programação:** Google Gemini — escrita e refinamento dos shaders GLSL (espaço de cor YIQ, ruído FM e suavidade VHS), síntese de áudio analógico (Web Audio API) e scripts de empacotamento.

## ❔ FAQ - Frequently Asked Questions
Aqui estão respostas dadas para perguntas (não) feitas.

**P: Haverá versão para Linux ou Mac?**
R: Provavelmente não. Não testei se o app de Windows funciona no Linux e Mac pelo Wine, mas deve funcionar. Também não pretendo fazer versão pra iOS.

**P: Como o simulador funciona?**
R: É bem simples. Tudo é feito em HTML e pouquíssimas coisas (como a função de salvar os vídeos no Android) são feitas em Java e em JavaScript. Por isso é muito leve e funciona em qualquer placa de vídeo integrada ou dedicada moderna. Adicionarei mais detalhes do funcionamento de forma gradual no futuro.

**P: O que te deu a ideia do simulador?**
R: Sempre gostei de coisas antigas e retrô. Nunca achei um programa que conseguisse simular bem esses efeitos de TV analógica (no caso a parabólica de banda C) e resolvi fazer eu mesmo um simulador bem simples com a ajuda benigna da Inteligência Artificial.

**P: Como pretende ir melhorando o simulador?**
R: Devo atualizar ele poucas vezes. A atualização demora, vem muita coisa nova. Sempre assim. Também pretendo fazer uma versão PRO do simulador, voltado para placas de vídeo mais potentes, com melhores efeitos visuais e de áudio, além de muito mais funções. Mesmo sendo "PRO", também será gratuito. Também irei disponibilizar o simulador em Inglês.

# 📩 Envie sua pergunta ou sugestão:
Envie pelo e-mail **ytmzreserva@gmail.com**.
