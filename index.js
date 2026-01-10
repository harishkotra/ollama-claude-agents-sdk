import ollama from 'ollama'

class Agent {
    constructor(model = 'qwen3:4b', systemPrompt = 'You are a helpful AI assistant. If you are provided with data from tools, assume it is real and current. Use it to answer the user.') {
        this.model = model
        this.messages = [
            { role: 'system', content: systemPrompt }
        ]

        // Define available tools
        this.tools = [
            {
                type: 'function',
                function: {
                    name: 'get_current_weather',
                    description: 'Get the current weather for a location',
                    parameters: {
                        type: 'object',
                        properties: {
                            location: {
                                type: 'string',
                                description: 'The city and state, e.g. San Francisco, CA'
                            },
                            unit: {
                                type: 'string',
                                enum: ['celsius', 'fahrenheit']
                            }
                        },
                        required: ['location']
                    }
                }
            }
        ]
    }

    async chat(userInput) {
        this.messages.push({ role: 'user', content: userInput })

        process.stdout.write('Agent (thinking): ')

        try {
            const response = await ollama.chat({
                model: this.model,
                messages: this.messages,
                tools: this.tools, // Enable tools
                stream: false // Turn off stream for easier tool handling in demo
            })

            const message = response.message
            process.stdout.write(JSON.stringify(message.content || '...')) // Show thought process or content
            console.log('')

            // Handle Tool Calls
            if (message.tool_calls) {
                console.log('\n[Tool Call Detected]:', message.tool_calls)
                this.messages.push(message) // Add assistant's tool call message

                for (const tool of message.tool_calls) {
                    if (tool.function.name === 'get_current_weather') {
                        const args = tool.function.arguments
                        console.log(`Executing tool: ${tool.function.name} with args`, args)
                        // Mock tool execution
                        const toolResult = `The weather in ${args.location} is 72°F and sunny.`

                        this.messages.push({
                            role: 'tool',
                            content: toolResult,
                            tool_call_id: tool.id
                        })
                    }
                }

                // Setup final response after tools
                const finalResponse = await ollama.chat({
                    model: this.model,
                    messages: this.messages,
                    stream: false
                })
                console.log('\nAgent (Final):', finalResponse.message.content)
                return finalResponse.message.content

            } else {
                console.log('\nAgent:', message.content)
                this.messages.push(message)
                return message.content
            }

        } catch (error) {
            console.error('Error communicating with Ollama:', error)
            return null
        }
    }
}

// Demo usage
import readline from 'readline'

async function runDemo() {
    console.log('--- Local Agent Demo (Powered by Ollama) ---')
    console.log('Ensure you have a model running (e.g. `ollama pull qwen3:4b`)\n')

    const agent = new Agent('qwen3:4b', 'You are a helpful AI assistant.')

    const prompts = [
        "Explain the concept of 'Agentic Workflow' in simple terms.",
        "Write a short haiku about open source software.",
        "Draft a professional email declining a job offer politely.",
        "Generate 3 creative ideas for a weekend project using Node.js."
    ]

    console.log('Select a prompt to test:')
    prompts.forEach((p, i) => console.log(`${i + 1}. ${p}`))
    console.log(`${prompts.length + 1}. [Custom Input]`)

    const rl = readline.createInterface({
        input: process.stdin,
        output: process.stdout
    })

    rl.question('\nEnter your choice (number): ', async (choice) => {
        rl.close()

        let selectedPrompt = ''
        const index = parseInt(choice) - 1

        if (index >= 0 && index < prompts.length) {
            selectedPrompt = prompts[index]
        } else if (parseInt(choice) === prompts.length + 1) {
            // Simple way to get custom input, for now let's just use defaults or ask again.
            // To keep it simple for this step, I'll allow one custom input via another readline or just simpler logic.
            // Let's re-open readline for custom input.
            const rl2 = readline.createInterface({ input: process.stdin, output: process.stdout })
            return new Promise(resolve => {
                rl2.question('Enter your custom prompt: ', async (custom) => {
                    rl2.close()
                    console.log(`\nUser: ${custom}`)
                    await agent.chat(custom)
                    resolve()
                })
            })
        } else {
            console.log('Invalid selection. Running default prompt.')
            selectedPrompt = prompts[0]
        }

        if (selectedPrompt) {
            console.log(`\nUser: ${selectedPrompt}`)
            await agent.chat(selectedPrompt)
        }
    })
}

runDemo()
