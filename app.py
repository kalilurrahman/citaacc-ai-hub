import gradio as gr

def greet(name):
    return "Hello " + name + "!!"

with gr.Blocks(title="CITAACC AI Hub") as demo:
    gr.Markdown("# CIT Alumni Association - Chennai Chapter AI Articles Hub")
    gr.Markdown("Welcome to our AI hub! Here we share and discuss the latest articles and tools in Artificial Intelligence.")

    with gr.Tab("Articles"):
        gr.Markdown("### Latest Articles")
        gr.Markdown("- [Coming Soon] Article 1: Introduction to Generative AI")
        gr.Markdown("- [Coming Soon] Article 2: The Future of LLMs")

    with gr.Tab("Tools"):
        gr.Markdown("### AI Tools Sandbox")
        name_input = gr.Textbox(label="Enter your name")
        greet_output = gr.Textbox(label="Greeting")
        greet_btn = gr.Button("Greet Me")
        greet_btn.click(fn=greet, inputs=name_input, outputs=greet_output)

if __name__ == "__main__":
    demo.launch()
