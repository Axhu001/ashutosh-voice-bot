const questionBox = document.getElementById("question");
const answerBox = document.getElementById("answer");
const statusText = document.getElementById("status");
const askBtn = document.getElementById("askBtn");
const speakBtn = document.getElementById("speakBtn");
const stopBtn = document.getElementById("stopBtn");
const sampleContainer = document.getElementById("sampleQuestions");
const userQuestionText = document.getElementById("userQuestionText");
const micLabel = document.getElementById("micLabel");

const unknownAnswer = "Sorry, this question is not available in my listed interview questions. Please choose one of the suggested questions below, or ask a question related to those topics.";

const answers = [
  {
    keywords: ["tell me about yourself", "introduce yourself", "your introduction", "who are you", "brief introduction"],
    answer: "I am Ashutosh Vishwakarma, currently pursuing M.Tech in Thermal Engineering at IIT ISM Dhanbad. My core background is mechanical engineering, CFD simulation, heat transfer, and renewable energy systems. Along with engineering, I am strongly interested in AI tools because I enjoy building practical solutions that can save time and make complex work easier. I see myself as a fast learner, a problem solver, and someone who can adapt quickly when given a new challenge."
  },
  {
    keywords: ["life story", "your story", "background", "your journey"],
    answer: "My life story is built around curiosity, persistence, and continuous learning. I come from a mechanical engineering background and I am currently pursuing M.Tech in Thermal Engineering at IIT ISM Dhanbad. During my academic journey, I worked on CFD simulations, heat transfer, and Savonius wind turbine performance improvement. What defines me is that I do not stop at theory; I like to convert concepts into working models, simulations, and practical outputs."
  },
  {
    keywords: ["superpower", "biggest strength", "number one strength", "main strength"],
    answer: "My number one superpower is learning complex things quickly and converting them into practical results. Whether it is CFD, research writing, simulation work, or building this voice bot, I like to break the problem into smaller parts, learn what is required, and keep improving until the output works. I may not know everything at the start, but I know how to learn and execute with consistency."
  },
  {
    keywords: ["top 3", "growth areas", "areas to grow", "like to grow", "improve yourself"],
    answer: "The top three areas I want to grow in are advanced AI agent development, stronger software engineering practices, and communication in professional environments. I want to become better at building end-to-end AI systems, writing cleaner and scalable code, and explaining technical ideas in a simple way to both technical and non-technical users."
  },
  {
    keywords: ["misconception", "coworkers", "wrong about you", "people misunderstand"],
    answer: "A possible misconception coworkers may have about me is that I am quiet or reserved in the beginning. In reality, I take time to understand the work, the people, and the expectations before speaking strongly. Once I understand the problem clearly, I become very involved, ask practical questions, and contribute with full ownership."
  },
  {
    keywords: ["boundaries", "limits", "comfort zone", "push yourself"],
    answer: "I push my boundaries by taking up tasks that are slightly outside my comfort zone. For example, moving from mechanical engineering and CFD work to building an AI voice bot required me to learn web technologies, voice interaction, and deployment. I usually start with a working basic version, then improve it step by step until it becomes presentable and useful."
  },
  {
    keywords: ["why 100x", "join 100x", "100x", "why this company"],
    answer: "I want to join 100x because it gives me the opportunity to work on real AI products and AI agents, not just theoretical concepts. I like environments where learning is fast, ownership is high, and the work has visible impact. I believe 100x can help me grow from someone who uses AI tools into someone who can build useful AI systems for real users."
  },
  {
    keywords: ["why should we hire", "hire you", "select you", "why you"],
    answer: "You should hire me because I bring a combination of analytical thinking, engineering discipline, and strong willingness to learn. I have experience solving complex simulation problems, working with research-based tasks, and building practical outputs under constraints. For an AI agent role, I may still be growing technically, but I can learn quickly, take ownership, and keep improving until the solution works."
  },
  {
    keywords: ["interested in ai", "why ai", "interest in ai", "artificial intelligence"],
    answer: "I am interested in AI because it can convert knowledge into useful action. In engineering, I often worked with complex analysis and time-consuming workflows. AI excites me because it can help people make decisions faster, automate repetitive tasks, and build assistants that actually reduce effort. I want to be part of that practical side of AI."
  },
  {
    keywords: ["ai agents", "agent", "ai agent", "agents excite"],
    answer: "What excites me about AI agents is that they are not just chatbots. A good AI agent can understand a goal, plan steps, use tools, and help users complete real tasks. I see AI agents as the next step in making technology more useful, especially for people who may not be technical but still need powerful digital assistance."
  },
  {
    keywords: ["project proud", "proud of", "best project", "favorite project"],
    answer: "A project I am proud of is my work on Savonius wind turbine performance improvement using CFD simulation. I studied blade modification and deflector-based flow control to improve performance. The project strengthened my understanding of fluid flow, pressure distribution, torque generation, and simulation-based design. It also taught me patience because CFD work requires repeated testing, validation, and careful interpretation."
  },
  {
    keywords: ["difficult problem", "challenge", "solved", "problem you solved", "challenge overcome"],
    answer: "One difficult problem I worked on was setting up and interpreting CFD simulations for a modified Savonius wind turbine. The challenge was not only to run the simulation but to understand why performance changed with blade shape, deflector position, and flow behavior. I solved it by breaking the work into geometry, meshing, solver setup, validation, and contour-based analysis."
  },
  {
    keywords: ["failure", "mistake", "learned", "what you learned"],
    answer: "One thing I learned from failure is that starting with an overcomplicated solution can waste time. In many technical tasks, I now first build a simple working version, verify it, and then improve it. This approach helped me in simulations, writing, and even while building this voice bot. The lesson is simple: working first, polishing later."
  },
  {
    keywords: ["pressure", "deadline", "stress", "handle pressure"],
    answer: "I handle pressure by reducing confusion first. I list what needs to be done, identify the most important part, and start with the minimum working output. Once the basic version is ready, I improve quality step by step. This helps me stay calm and productive even when the deadline is close."
  },
  {
    keywords: ["time", "manage time", "time management", "your time"],
    answer: "I manage time by separating urgent work from important work. For technical tasks, I prefer making a checklist and finishing the core functionality first. After that, I polish the presentation, documentation, and small details. This approach helps me avoid getting stuck in perfection too early."
  },
  {
    keywords: ["motivate", "motivation", "what motivates"],
    answer: "I am motivated by progress. When I see that something which was confusing yesterday becomes clear today, it gives me energy. I also feel motivated when my work becomes useful for others, whether it is explaining a concept, improving a simulation, or building a small tool like this voice bot."
  },
  {
    keywords: ["core values", "values", "your values"],
    answer: "My core values are honesty, ownership, continuous learning, and practical problem solving. I believe it is better to be clear about what I know and what I need to learn. Once I take responsibility for a task, I try to complete it sincerely and improve the output as much as possible."
  },
  {
    keywords: ["weakness", "biggest weakness", "area of weakness"],
    answer: "One area I am working on is becoming faster in unfamiliar software development tasks. My engineering background is strong, but AI product development requires regular practice with web tools, APIs, and deployment. I am improving this by building projects, testing them, and learning from errors instead of avoiding them."
  },
  {
    keywords: ["learn new", "learning", "new skill", "learn skills"],
    answer: "My learning approach is practical. First, I understand the basic concept, then I try to build a small working example. After that, I improve it by reading documentation, watching examples, and fixing errors. This method helps me learn faster because I am applying the concept instead of only reading about it."
  },
  {
    keywords: ["unfamiliar", "never seen", "new problem", "unknown problem"],
    answer: "When I face a problem I have never seen before, I first define the expected output clearly. Then I break the problem into smaller parts and solve one part at a time. I also test continuously, because testing gives feedback faster than guessing. This approach helps me move even when the full solution is not clear at the beginning."
  },
  {
    keywords: ["5 years", "five years", "career goals", "future"],
    answer: "In the next five years, I want to become a strong AI and engineering problem solver who can build reliable tools and products. I want to grow in AI agents, automation, and applied technology while keeping my analytical foundation strong. My goal is to work on systems that create real value for users."
  },
  {
    keywords: ["work environment", "perform best", "culture", "team culture"],
    answer: "I perform best in an environment where expectations are clear, learning is encouraged, and people take ownership of their work. I like teams where questions are welcomed, feedback is direct, and the focus is on solving the problem rather than only discussing it."
  },
  {
    keywords: ["impact", "create impact", "impact you want"],
    answer: "The impact I want to create is to build solutions that make complex work easier for people. Whether in engineering or AI, I like tools that reduce effort, improve clarity, and help users take action. I want my work to be practical, useful, and reliable."
  },
  {
    keywords: ["hobbies", "free time", "your hobbies"],
    answer: "In my free time, I like exploring technology, improving my technical skills, and working on practical projects. I also enjoy learning how different tools work because it helps me become more independent and confident while solving new problems."
  },
  {
    keywords: ["why switching", "mechanical to ai", "thermal to ai", "career switch"],
    answer: "I do not see it as leaving engineering completely. I see it as adding AI skills to my analytical engineering background. Mechanical engineering trained me to solve complex problems, and AI gives me tools to build faster and more useful solutions. This combination helps me approach problems with both technical depth and practical execution."
  },
  {
    keywords: ["voice bot", "this bot", "why did you build", "built this"],
    answer: "I built this voice bot to show that I can learn quickly and convert an idea into a working product. It combines web development, speech recognition, text-to-speech, user interface design, and interview-style content. For me, it is not only a demo, but proof that I can take a requirement, build it, test it, and improve it step by step."
  },
  {
    keywords: ["leadership", "led a team", "teamwork", "team work"],
    answer: "My teamwork style is calm and ownership-based. I first try to understand the task clearly, then contribute where I can add value. In team situations, I believe communication, responsibility, and regular progress matter more than only giving ideas. I am comfortable asking questions, helping others, and taking responsibility for my part of the work."
  },
  {
    keywords: ["feedback", "criticism", "handle feedback"],
    answer: "I take feedback as a way to improve the final output. If the feedback is clear, I act on it quickly. If something is unclear, I ask practical questions and confirm the expectation. I try not to take feedback personally because in technical work, the goal is to improve the solution, not protect ego."
  },
  {
    keywords: ["conflict", "disagreement", "team conflict"],
    answer: "If there is a disagreement, I first try to understand the other person's reason instead of reacting immediately. Then I explain my point with facts, examples, or expected output. If both options are possible, I prefer testing quickly and choosing the one that works better. This keeps the discussion practical and reduces unnecessary conflict."
  },
  {
    keywords: ["salary", "expectation", "compensation"],
    answer: "At this stage, my main focus is the role, learning opportunity, and long-term growth. I would be open to a fair compensation structure as per the company standards and my responsibilities. My priority is to join a place where I can contribute sincerely and grow fast."
  },
  {
    keywords: ["relocate", "location", "work from office", "remote"],
    answer: "Yes, I am open to relocation if the role provides a strong learning opportunity and meaningful work. I believe being flexible in the early stage of my career is important, especially when the work can help me grow technically and professionally."
  },
  {
    keywords: ["api", "deployment", "github", "streamlit"],
    answer: "For this project, I focused on keeping the bot simple and easy to run directly from GitHub Pages without requiring an API key or command-line setup. The aim was to make it accessible, lightweight, and easy for anyone to test from a browser."
  },
  {
    keywords: ["research", "thesis", "savonius", "wind turbine"],
    answer: "My M.Tech work is focused on improving the performance of a Savonius wind turbine using CFD simulation. I studied blade modification and deflector-based flow control to reduce negative torque and improve power performance. This work helped me develop strong skills in simulation setup, meshing, validation, contour interpretation, and technical analysis."
  }
];

const sampleQuestions = [
  "Tell me about yourself.",
  "What should we know about your life story?",
  "What's your #1 superpower?",
  "What are the top 3 areas you'd like to grow in?",
  "Why do you want to join 100x?",
  "Why should we hire you?",
  "Why are you interested in AI?",
  "What excites you about AI agents?",
  "Tell me about a project you are proud of.",
  "Describe a difficult problem you solved.",
  "Tell me about a failure and what you learned.",
  "How do you handle pressure?",
  "How do you manage your time?",
  "What motivates you?",
  "What are your core values?",
  "What is your biggest weakness?",
  "How do you learn new skills?",
  "How do you push your boundaries?",
  "What misconception do coworkers have about you?",
  "Where do you see yourself in 5 years?",
  "What work culture helps you perform best?",
  "What impact do you want to create?",
  "What are your hobbies?",
  "Why are you moving from mechanical engineering to AI?",
  "Why did you build this voice bot?",
  "How do you handle feedback?",
  "How do you handle conflict in a team?",
  "Are you open to relocation?",
  "Tell me about your thesis project.",
  "Why did you choose GitHub Pages for this bot?"
];

function normalizeText(text) {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9\s]/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

function getAnswer(question) {
  const q = normalizeText(question);
  let bestMatch = null;
  let bestScore = 0;

  for (const item of answers) {
    let score = 0;
    for (const keyword of item.keywords) {
      const k = normalizeText(keyword);
      if (q.includes(k)) score += k.length + 10;
      else {
        const words = k.split(" ").filter(w => w.length > 2);
        const hits = words.filter(w => q.split(" ").includes(w)).length;
        if (words.length && hits === words.length) score += k.length;
        else if (words.length >= 2 && hits >= Math.ceil(words.length * 0.75)) score += hits * 3;
      }
    }
    if (score > bestScore) {
      bestScore = score;
      bestMatch = item;
    }
  }

  return bestScore >= 12 && bestMatch ? bestMatch.answer : unknownAnswer;
}

function improvePronunciation(text) {
  return text
    // Name — phonetic spelling TTS engines handle well
    .replace(/Ashutosh Vishwakarma/gi, "Aashutosh Vishwakarma")
    .replace(/\bAshutosh\b/gi, "Aashutosh")

    // Institution
    .replace(/IIT ISM Dhanbad/gi, "I I T I S M Dhanbad")
    .replace(/\bIIT\b/g, "I I T")
    .replace(/\bISM\b/g, "I S M")

    // Degrees
    .replace(/M\.Tech/gi, "M Tech")
    .replace(/B\.Tech/gi, "B Tech")

    // Acronyms — spaced letters so TTS reads each letter
    .replace(/\bCFD\b/g, "C F D")
    .replace(/\bAPI\b/g, "A P I")
    .replace(/\bUI\b/g, "U I")
    .replace(/\bAI\b/g, "A I")

    // Technical terms commonly mispronounced
    .replace(/Savonius/gi, "Sah-voh-nee-us")
    .replace(/torque/gi, "tork")
    .replace(/contour/gi, "con-tour")
    .replace(/meshing/gi, "mesh-ing")

    // Product / platform names
    .replace(/GitHub Pages/gi, "Git Hub Pages")
    .replace(/GitHub/gi, "Git Hub")
    .replace(/Streamlit/gi, "Stream-lit")

    // Numbers and symbols
    .replace(/100x/gi, "hundred-ex");
}

function chooseIndianVoice() {
  const voices = window.speechSynthesis.getVoices();
  return (
    voices.find(v => v.lang === "en-IN" && v.name.toLowerCase().includes("ravi")) ||
    voices.find(v => v.lang === "en-IN" && v.name.toLowerCase().includes("prabhat")) ||
    voices.find(v => v.lang === "en-IN" && v.name.toLowerCase().includes("google")) ||
    voices.find(v => v.lang === "en-IN") ||
    voices.find(v => v.name.toLowerCase().includes("india")) ||
    voices.find(v => v.lang && v.lang.startsWith("en")) ||
    voices[0]
  );
}

function speak(text) {
  if (!window.speechSynthesis) {
    statusText.textContent = "Speech output is not supported in this browser.";
    return;
  }

  const spokenText = improvePronunciation(text);
  const utterance = new SpeechSynthesisUtterance(spokenText);
  const selectedVoice = chooseIndianVoice();

  if (selectedVoice) utterance.voice = selectedVoice;
  utterance.lang = "en-IN";
  utterance.rate = 0.88;
  utterance.pitch = 0.9;
  utterance.volume = 1;

  window.speechSynthesis.cancel();
  window.speechSynthesis.speak(utterance);
}

function askBot() {
  const question = questionBox.value.trim();
  if (!question) {
    statusText.textContent = "Please type or speak a question first.";
    return;
  }

  const answer = getAnswer(question);
  userQuestionText.textContent = question;
  userQuestionText.classList.remove("muted");
  answerBox.textContent = answer;
  answerBox.classList.remove("muted");

  if (answer === unknownAnswer) {
    statusText.textContent = "Question not found in listed questions.";
  } else {
    statusText.textContent = "Answered. You can ask another listed question.";
  }

  micLabel.textContent = "Tap to Speak";
  speak(answer);
}

function startListening() {
  const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;

  if (!SpeechRecognition) {
    statusText.textContent = "Speech recognition is not supported. Please use Chrome or Edge.";
    return;
  }

  const recognition = new SpeechRecognition();
  recognition.lang = "en-IN";
  recognition.interimResults = false;
  recognition.continuous = false;

  recognition.onstart = () => {
    statusText.textContent = "Listening... please speak now.";
    micLabel.textContent = "Listening...";
    speakBtn.classList.add("listening");
  };

  recognition.onresult = (event) => {
    const transcript = event.results[0][0].transcript;
    questionBox.value = transcript;
    statusText.textContent = "Captured: " + transcript;
    speakBtn.classList.remove("listening");
    askBot();
  };

  recognition.onerror = (event) => {
    statusText.textContent = "Speech error: " + event.error + ". You can type the question instead.";
    speakBtn.classList.remove("listening");
    micLabel.textContent = "Tap to Speak";
  };

  recognition.start();
}

function stopVoice() {
  window.speechSynthesis.cancel();
  statusText.textContent = "Voice stopped.";
  micLabel.textContent = "Tap to Speak";
  speakBtn.classList.remove("listening");
}

askBtn.addEventListener("click", askBot);
speakBtn.addEventListener("click", startListening);
stopBtn.addEventListener("click", stopVoice);
window.speechSynthesis.onvoiceschanged = () => chooseIndianVoice();

sampleQuestions.forEach(q => {
  const chip = document.createElement("button");
  chip.className = "chip";
  chip.textContent = q;
  chip.onclick = () => {
    questionBox.value = q;
    askBot();
  };
  sampleContainer.appendChild(chip);
});
