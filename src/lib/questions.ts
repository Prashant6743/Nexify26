export interface Question {
  id: number;
  text: string;
  options: string[];
  correctIndex: number;
}

export const dualityQuestions: Question[] = [
  {
    id: 1,
    text: "What does 'Generative AI' primarily refer to?",
    options: [
      "AI that identifies patterns in existing data",
      "AI that generates new content like images, text, or audio",
      "AI that controls robotics and automation",
      "AI that compresses and stores large datasets"
    ],
    correctIndex: 1
  },
  {
    id: 2,
    text: "Which of the following is a Large Language Model (LLM)?",
    options: [
      "DALL-E",
      "Stable Diffusion",
      "GPT-4",
      "AlphaFold"
    ],
    correctIndex: 2
  },
  {
    id: 3,
    text: "What technique is used to adapt a pre-trained AI model to a specific task with minimal data?",
    options: [
      "Training from Scratch",
      "Reinforcement Learning",
      "Few-Shot / Fine-Tuning",
      "Random Forest Boosting"
    ],
    correctIndex: 2
  },
  {
    id: 4,
    text: "In the context of AI, what does 'RAG' stand for?",
    options: [
      "Rapid Application Generation",
      "Retrieval-Augmented Generation",
      "Recursive Attention Gating",
      "Real-time Agent Grounding"
    ],
    correctIndex: 1
  },
  {
    id: 5,
    text: "What is the primary goal of 'AI Alignment'?",
    options: [
      "To make AI systems run faster on cheaper hardware",
      "To synchronise AI training data across multiple servers",
      "To ensure AI behaves in accordance with human values and intentions",
      "To align the AI's output with the most popular online opinion"
    ],
    correctIndex: 2
  }
];
