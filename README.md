# Claude-Style Agent Demo with Local Ollama

This project demonstrates how to build an Agentic workflow in Node.js using **Ollama** for local inference, mimicking the patterns often used with the **Claude Agent SDK**.

While the official `@anthropic-ai/sdk` connects to the Anthropic API, this demo shows how to implement a similar `Agent` class that connects to a locally running Ollama instance, enabling usage of "Agent" capabilities (like Tool Calling) without external dependencies or costs.

#### Example Response

<img width="829" height="409" alt="image" src="https://github.com/user-attachments/assets/6424c3f3-18b1-4cee-8331-dabeb5b5b54d" />


## Prerequisites

1. **Install Ollama**: [Download Ollama](https://ollama.com/)
2. **Pull a Model**: This demo requires a model that supports Tool Calling (e.g., `llama3.1`, `llama3.2`, `mistral`).
   ```bash
   ollama pull llama3.2
   ```

## Setup

1. Install dependencies:
   ```bash
   npm install
   ```

## Running the Demo

Run the main script:
```bash
node index.js
```

You will be presented with a menu of options to test the Agent:

```
1. Explain the concept of 'Agentic Workflow' in simple terms.
2. Write a short haiku about open source software.
3. Draft a professional email declining a job offer politely.
4. Generate 3 creative ideas for a weekend project using Node.js.
5. [Custom Input]
```

Select a number to see the Agent in action.

## How It Works

- **`index.js`**: Defines an `Agent` class that maintains conversation state.
- **Interactive Menu**: A simple CLI menu allows you to choose pre-defined prompts or enter your own.
- **Local Inference**: All logic runs locally on your machine via Ollama.

## "Claude Agent SDK" Note

The term "Claude Agent SDK" typically refers to using Anthropic's models for agentic tasks. Since Anthropic's SDK is specific to their API, this demo allows you to use similar **Agentic Patterns** (like the `Agent` class abstraction and `tools` array) but backed by your own local hardware using Ollama.

## License

MITNC-1.1: MIT-style terms plus a No Capture clause.

Use, copy, modify, merge, publish, distribute and sell this freely, commercial use included.

It is not OSI open source. A lab that trains on public knowledge and then restricts public
research, or VIP-gates frontier models to a hand-picked few, is excluded from the license
until that conduct has been cured publicly for 30 consecutive days.

See [LICENSE](LICENSE) for the full text.
