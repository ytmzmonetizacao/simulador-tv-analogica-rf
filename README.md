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

- **Idealização, Direção Criativa & Testes:** Douglas — definição dos requisitos técnicos, curadoria de referências reais de *Sun Outage* (1993), validação visual/sonora quadro a quadro e testes de desempenho.
- **Assistência de Programação:** Google Gemini — escrita e refinamento dos shaders GLSL (espaço de cor YIQ, ruído FM e suavidade VHS), síntese de áudio analógico (Web Audio API) e scripts de empacotamento.
