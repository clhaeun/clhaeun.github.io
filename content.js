window.PORTFOLIO_CONTENT = {
  "profile": {
    "name": "Chaeun Lee",
    "affiliation": "Undergraduate · Sungkyunkwan University",
    "portrait": "assets/profilepic.jpg",
    "email": "jenc@g.skku.edu",
    "links": [
      {
        "label": "CV",
        "url": "assets/Chaeun_Lee_CV.pdf"
      },
      {
        "label": "GitHub",
        "url": "https://github.com/clhaeun"
      },
      {
        "label": "Google Scholar",
        "url": "https://scholar.google.com/citations?user=eqDtSA0AAAAJ&hl=ko"
      },
      {
        "label": "Email",
        "url": "mailto:jenc@g.skku.edu"
      }
    ],
    "intro": [
      "I want to build fast visual world models that learn dynamics from video and actions. I want users to create and change visual worlds in real time without scripting every consequence, and agents to reason about possible futures before choosing an action. I am particularly interested in how objects and characters interact and how the world continues to change outside the camera’s view.",
      "I want to understand which dynamics these models learn and whether they can apply them to unfamiliar combinations of actions and environmental conditions. A model might misrepresent the current state, miss a possible outcome, misjudge its likelihood, or make a poor decision despite accurate predictions. By varying actions and environmental conditions from the same initial state, I would study these failures and use the results to guide my work on state representations, update rules, model architectures, learning algorithms, and training objectives for long-horizon prediction and reasoning.",
      "My work on π₀ led me to ask how model and memory design interact with execution on GPUs and NPUs. Building on that experience, I want to explore those choices through KV-cache reuse, kernel design, and compiler optimization. Within a fixed memory and response-time budget, I would study when to retain more history, extend a rollout, explore another possible future, or check a prediction more carefully."
    ],
    "interests": [
      "Visual World Models",
      "Generative Modeling",
      "Reasoning and Planning",
      "Efficient Models and Systems"
    ]
  },
  "research": [
    {
      "id": "repairagent",
      "shortTitle": "Embodied planning & recovery",
      "title": "Planning and Recovery for Cross-Embodiment Transfer",
      "subtitle": "RepairAgent Baseline · CSI-Agent Lab · ICML 2026",
      "image": "assets/repairagent_icml_panda.png",
      "imageAlt": "Conceptual illustration of robot execution feedback and recovery decisions after a failed action",
      "paragraphs": [
        "I implemented and evaluated the RepairAgent baseline for our ICML 2026 work on cross-embodiment transfer, adapting its generate–repair–revise loop to robot control in RLBench and Genesis.",
        "I built recovery feedback from failed program statements, scene and gripper states, execution history, and task constraints. The pipeline preserved completed actions and revised the remaining program from the state reached after failure.",
        "A skill may retain its goal across robots even when the action needed to achieve it changes with the robot’s capabilities or physical surroundings. Working on recovery made me ask which assumptions about the state an agent should revisit after a failure and which parts of its plan still apply.",
        "I want to study predictive models that help an agent anticipate an action’s consequences before executing it. When the outcome differs from the prediction, the agent should use the new observation to update its estimate of the state and revise its plan. I am interested in representations that capture what different robots share about a task while accounting for how each robot interacts with its surroundings. I would test whether the learned rules carry over to unfamiliar physical conditions and longer action sequences."
      ],
      "links": [
        {
          "label": "Code",
          "url": "https://github.com/clhaeun/embodied-repairagent"
        },
        {
          "label": "Paper",
          "url": "https://proceedings.mlr.press/v306/choi26c.html"
        }
      ]
    },
    {
      "id": "gram",
      "shortTitle": "Recursive reasoning / GRAM",
      "title": "Recursive Reasoning Beyond a Single Trajectory",
      "subtitle": "GRAM Reproduction · KAIST MLML · Jun–Aug 2026",
      "image": "assets/gram_stochastic_trajectories.png",
      "imageAlt": "Research diagram contrasting deterministic and stochastic latent reasoning trajectories",
      "paragraphs": [
        "I reproduced GRAM (Generative Recursive reAsoning Models) on N-Queens, Graph Coloring, and Sudoku, implementing the prior and posterior heads, stochastic latent sampling, KL regularization, and the training and evaluation pipelines.",
        "I checked whether a correct solution appeared among the sampled candidates and, when it did, whether the model selected it. In the settings I tested, many failures occurred because none of the samples contained a correct solution. I also varied the noise distribution, recursion depth, and sample count to examine their effects on reasoning accuracy and solution diversity.",
        "These experiments made me ask what additional reasoning computation achieves. Does another sample explore a useful alternative or repeat a similar mistake? Does deeper recursion improve a candidate, or do the latent representation and training objective limit which reasoning paths the model can explore?",
        "I want to ask related questions about stochastic world models. Which futures do their latent variables represent, and does training encourage them to capture meaningfully different outcomes? I also want to test whether an outcome’s predicted likelihood changes appropriately with the action and environment. A planner must weigh the range of possible outcomes and their risks when choosing an action. When should it use extra computation to generate more futures, and when should it examine the candidates it already has?"
      ],
      "links": [
        {
          "label": "Code",
          "url": "https://github.com/clhaeun/gram-repro"
        }
      ]
    },
    {
      "id": "vla-npu",
      "shortTitle": "VLA inference on NPU",
      "title": "Accelerating VLA Inference on a Dataflow NPU",
      "subtitle": "π₀ VLA · ICEIC 2027 · Accepted for presentation",
      "image": "assets/example.jpg",
      "imageAlt": "Conceptual VLA dataflow from vision-language prefix states to repeated action refinement on an NPU",
      "paragraphs": [
        "I profiled π₀ on a many-core NPU to understand how its vision–language backbone and action expert compute and reuse information. The backbone processes the observation context once per action chunk, while the action expert repeatedly refines the actions using the same cached prefix keys and values (KV).",
        "I implemented attention tiling, module-specific MLP fusion and accumulation, and page-mapped prefix KV reuse. The backbone and action expert required different execution strategies because their tensor shapes, reduction dependencies, and bottlenecks differed. Keeping the prefix KV in L1 across ten refinement steps allowed the expert to update only the suffix during the last nine while still attending to the full context.",
        "With the context length and number of refinement steps held fixed, the final implementation achieved a median model latency of 707.06 ms per action chunk, 11.72% below the previously measured baseline of 800.93 ms.",
        "In AI System Design, I studied long-context architectures, Mamba, and GRPO alongside memory management, compilers, and execution systems. This helped me connect architecture and learning algorithms to the computation they require. In π₀, I used that perspective to identify what changes at each refinement step before deciding how to execute it.",
        "What can a model safely reuse, and what must it update when its inputs change? In π₀, the prefix remains valid within an action chunk and is recomputed for the next one. A world model must also account for changes that continue outside the camera’s view. I want to understand what past observations to retain, how to update the estimated state in the meantime, and how to revise it when a new observation arrives.",
        "I want to study these choices through model and memory design, GPU and NPU kernels, and compiler optimization. With memory and response time held fixed, I would compare retaining more observation history, extending a rollout, sampling another future, and examining a prediction more carefully. I would measure how each choice affects state tracking, long-horizon consistency, and action selection."
      ],
      "links": [],
      "detailsTitle": "Optimization details",
      "details": [
        {
          "title": "Model-Level Dataflow",
          "paragraphs": [
            "Once per action chunk, the vision–language backbone processes an 832-token observation prefix and caches its keys and values. The 18-layer action expert reuses them across ten refinement steps, updating the entire 64-token action suffix at each step. A new observation refreshes the prefix KV for the next chunk."
          ]
        },
        {
          "title": "Shape-Aware Compute Mapping",
          "paragraphs": [
            "Profiling showed that the backbone MLPs were compute-bound and the action expert MLPs were more sensitive to memory traffic. I used their tensor shapes and reduction dependencies to choose an execution strategy for each module.",
            "For attention, I kept the query block at 32 tokens and increased the KV block from 32 to 64. For the expert’s 896-token KV sequence, this cut KV-block iterations from 28 to 14 and inter-block output rescalings from 27 to 13 per query block, with the same attention matrix-multiplication work."
          ]
        },
        {
          "title": "Module-Specific MLP Fusion",
          "paragraphs": [
            "In the backbone, I fused Gate–GELU into the matrix-multiplication epilogue, eliminating a separate activation kernel and intermediate gate-output transfers. In the action expert, I completed full-K accumulation before applying Gate–GELU and Up–Multiply, so the fused operations acted on completed projections before writeback and avoided storing separate Gate and Up intermediates."
          ]
        },
        {
          "title": "Prefix KV Residency and Reuse",
          "paragraphs": [
            "I kept the prefix KV of all 18 layers in L1 across ten refinement steps, using 64-token logical pages. Page-mapped access let attention read the full 896-token context while reusing thirteen fixed prefix pages and updating only the suffix page during the final nine steps. Each new action chunk refreshed the prefix pages."
          ]
        }
      ]
    }
  ],
  "earlierResearch": [
    {
      "institution": "Embodied Insight Benchmark",
      "position": "Collaborative Research Project · CSI-Agent Lab · BEHAVIOR-1K / OmniGibson",
      "advisor": "",
      "paragraphs": [
        "In BEHAVIOR-1K/OmniGibson, I introduced time-dependent power outages during cake preparation and implemented state restoration so I could compare alternative plans from the same initial state.",
        "I also designed tasks that varied tool selection and scraper orientation to test whether agents could apply familiar tool functions in changed contexts, evaluating Context Adaptability and Scenario Flexibility.",
        "When a plan succeeds in one setting and fails in another, I want to know which change mattered and whether the agent adjusted to it. Restoring the same starting state allowed me to vary the plan while holding the initial conditions fixed.",
        "I want to use this approach to test how a world model’s predictions change when I vary an action or an environmental condition. I am particularly interested in whether a model predicts effects on surrounding objects whose movements were never specified, including in unfamiliar combinations of conditions. I would evaluate the predicted state and the decision based on it separately, since an agent can succeed even when its prediction of what happened was wrong."
      ],
      "links": [
        {
          "label": "Conceptual Reference",
          "url": "https://arxiv.org/abs/2411.02478"
        }
      ]
    },
    {
      "institution": "System Intelligence Lab, KAIST",
      "position": "Undergraduate Research Intern · Jun–Aug 2025",
      "advisor": "",
      "paragraphs": [
        "Through weekly seminars, I studied deep reinforcement learning, model-based RL, world models, diffusion models, and flow-based generative models. I also conducted Diffusion Posterior Sampling experiments for denoising and inpainting and presented the results in a lab seminar.",
        "In these experiments, I asked which parts of a reconstruction the observation supported and which details came from the learned prior. When several reconstructions fit the same input, how should a model represent that uncertainty?",
        "I now want to study this problem in a changing world. A model may have to infer what happened while an object was out of view and revise that inference when it reappears. I want to study how representations and learning objectives can help a model retain what it observed, keep several possible states open, and revise its predictions as new evidence arrives."
      ]
    }
  ],
  "publications": [
    {
      "title": "Accelerating VLA Inference on a Dataflow NPU",
      "authors": [
        "Chaeun Lee*",
        "Seongtae Hwang*",
        "Jinho Chang",
        "Seokin Hong"
      ],
      "authorNote": "*Equal contribution.",
      "venue": "Accepted for presentation at ICEIC 2027.",
      "contribution": "Implemented attention tiling, module-specific MLP fusion and accumulation, and prefix KV reuse for π₀ on a many-core NPU, achieving 707.06 ms median model latency per action chunk, 11.72% below the previously measured 800.93 ms baseline at the same context length and refinement count.",
      "links": [
        {
          "label": "Project",
          "url": "#vla-npu"
        }
      ]
    },
    {
      "title": "Efficient Skill Grounding via Code Refactoring with Small Language Models",
      "authors": [
        "Sera Choi",
        "Wonje Choi",
        "Saehun Chun",
        "Daehee Lee",
        "Jooyoung Kim",
        "Chaeun Lee",
        "Honguk Woo"
      ],
      "venue": "International Conference on Machine Learning (ICML), 2026",
      "contribution": "Implemented and evaluated the RepairAgent baseline for cross-embodiment transfer, detecting failures and revising the remaining plan from the changed state while preserving completed actions.",
      "links": [
        {
          "label": "Paper / PMLR",
          "url": "https://proceedings.mlr.press/v306/choi26c.html"
        },
        {
          "label": "arXiv",
          "url": "https://arxiv.org/abs/2606.07999"
        }
      ]
    }
  ],
  "technicalProjects": [
    {
      "title": "Pixel Recovery and Efficient NPU Inference",
      "meta": "STOB League 2025",
      "paragraphs": [
        "I worked on pixel recovery as an inverse problem, building detection and correction models and creating masks for a pipeline that combined bad-pixel detection, correction, and demosaicing. I was interested in how to represent corrupted image data and use the remaining observations to recover it.",
        "For NPU deployment, I applied INT4 GPTQ quantization and SparseGPT pruning. The resulting model achieved 11.43× compression, 87.5% lower memory usage, and 63.6% lower inference latency, with approximately 1 dB of PSNR degradation.",
        "I want to trace how errors in detection and masks propagate into the corrected image, and determine which image information must survive quantization or pruning. Understanding where useful structure is lost would help me decide how to design and evaluate the detection and correction stages together, and what to change in the architecture or training objective.",
        "A related question arises when a visual world model interprets imperfect observations. Several reconstructions may fit the observed pixels yet imply different futures. I want to study how the model should preserve that uncertainty when estimating state and predicting change. Evaluating reconstruction and downstream prediction alongside execution cost would show which information a compact model needs to retain."
      ]
    },
    {
      "title": "CUDA Kernel Optimization",
      "meta": "Parallel Computer Architecture & Programming",
      "paragraphs": [
        "I implemented tiled GEMM with 32×32 shared-memory tiles to increase data reuse, achieving up to 1.96× speedup over a global-memory baseline in the settings I tested.",
        "This work made data movement part of how I assess computational cost. Even at the same arithmetic operation count, tensor shapes, data layout, and memory access affect how much data a kernel can reuse before writeback.",
        "For world models and VLA models, I want to connect choices such as token count, attention structure, and repeated prediction to the kernels that execute them. I would use kernel implementation and compiler optimization to support those choices, then measure end-to-end latency, memory use, and prediction quality to test whether the design leaves room for longer rollouts or additional reasoning on the target hardware."
      ]
    }
  ]
};
