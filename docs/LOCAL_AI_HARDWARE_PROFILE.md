# Local AI Hardware Profile — 8GB Windows, Integrated Graphics

**Target machine:** Windows, 8GB system RAM, no dedicated GPU.  
**Cost ceiling:** ৳0.  
**Decision:** Local AI is optional and lightweight. Academic OS must remain fully useful without a running model.

## 1. Hardware reality

This machine is a constrained CPU-only target. The operating system, browser, Academic OS, Ollama runtime, model weights and context cache all share the same 8GB RAM.

Do not target 7B/8B models as the normal experience. Model size alone is not the whole memory requirement: runtime overhead and context cache also consume RAM. Ollama's own model guidance places many 7B models around an 8GB minimum, which leaves too little practical headroom on an 8GB Windows computer.

## 2. Model strategy

Use a staged model policy, not a fixed promise:

- **Default trial:** a 1B–1.5B instruction/chat model in a 4-bit quantized build, with a 2K context.
- **Optional experiment:** a 2B–3B 4-bit model only if the first model runs reliably and Windows has sufficient free memory. Expect slower responses and close other applications.
- **Do not recommend by default:** 7B/8B or larger models on this machine.
- Never download a model automatically. Show model size and estimated disk requirement and ask the user to confirm.

The first candidate to test is a current small Ollama model variant around 1B parameters. The precise model/tag must be checked against the live Ollama library at installation time; do not hard-code a tag that may have changed.

## 3. Runtime configuration

- Ollama runs on the user's own Windows computer.
- Bind only to localhost; do not expose the inference server to the public internet or local network.
- One model loaded at a time.
- One active request at a time.
- Start with a 2K context; allow 4K only if memory and responsiveness remain acceptable.
- Unload the model when idle or when the user chooses to release memory.
- Run inference only on explicit user action.
- Provide a visible stop/cancel control.
- If memory is low, fail gracefully and offer to retry with a smaller context/model.

## 4. Academic OS AI architecture

Use a provider-neutral interface:

- `AIProvider`: connect, status, listModels (where supported), generate, cancel.
- `OllamaLocalProvider`: calls the user's localhost Ollama API.
- `NoAIProvider`: deterministic offline fallback and helpful setup guidance.

Module services call the provider adapter; UI components must not call Ollama endpoints directly.

### Retrieval before generation

Academic OS should do as much work as possible without an LLM:

1. Search IndexedDB for relevant notes, papers, course materials and project records.
2. Rank/filter local snippets with deterministic text search first.
3. Send only selected excerpts and the user's question to the local model.
4. Display the source records used.
5. If no source was retrieved, label the answer as general model output, not as a sourced answer.

Do not send entire libraries or large PDFs into the prompt. Extract text locally, chunk it, and retrieve a small number of relevant passages. Keep prompt length short for the 8GB machine.

## 5. Workload policy by module

| Module | Default approach | LLM role |
|---|---|---|
| Research Lab | Local search, metadata forms, templates | Brainstorming, question refinement, outline feedback |
| Statistics Lab | JavaScript/Python-in-browser calculations | Explain computed results and assumptions only |
| Knowledge Base | IndexedDB search, tags, backlinks | Summarize selected notes and explain concepts |
| Learning Hub | Rules-based progress and quiz scoring | Generate practice questions and give feedback |

Statistical calculations must never be delegated to the language model. The model explains actual computed outputs; it does not invent p-values, coefficients, sample sizes or test results.

## 6. Reliability and privacy

- AI unavailable must never block CRUD, search, notes, learning paths, dataset import or statistical calculations.
- No cloud AI fallback.
- No third-party telemetry containing user prompts or academic content.
- No private content sent to GitHub.
- Do not enable remote Ollama access.
- Explain that local inference keeps prompts on the user's machine unless the user separately configures another service.
- A local model can still produce incorrect claims; all research citations and factual claims require verification.
- Use a visible notice that model output is assistance, not verified academic evidence.

## 7. User experience

Settings > Local AI should show:

- Connection: Connected / Not running.
- Model name and estimated size.
- Hardware profile: 8GB RAM, CPU-only.
- Context setting: 2K default.
- Buttons: Test connection, Select model, Download model (explicit confirmation), Release model, Disconnect.
- Clear warning if the chosen model may exceed available memory.
- A no-AI mode that keeps the whole product usable.

## 8. Installation and test acceptance

Before calling local AI supported on this machine:

1. Record Windows version, CPU model and free disk space.
2. Install Ollama only after the user approves.
3. Download one small quantized model only after explicit confirmation.
4. Close unnecessary applications and run a short test prompt.
5. Check memory use, response time, stability and whether the browser remains responsive.
6. Test a 2K context before trying 4K.
7. Keep the model only if the experience is acceptable.

No hardware upgrade is required or proposed. If local AI is too slow, Academic OS remains a capable non-AI academic workspace at ৳0.
