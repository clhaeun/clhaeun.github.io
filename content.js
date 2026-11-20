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
      "I want to study how world models learn interaction rules that can be reused under changing physical conditions and unfamiliar sequences of events. My longer-term goal is to build interactive worlds where actions have lasting consequences and changes continue beyond an agent’s view.",
      "My research experience includes embodied planning and recovery, simulation-based evaluation, stochastic recursive reasoning, and efficient VLA inference. Through these projects, I have worked on how agents respond to changed states, explore possible solutions, and carry out repeated inference efficiently."
    ],
    "interests": [
      "World Models",
      "Generative Models",
      "Embodied AI",
      "Efficient AI Systems"
    ]
  },
  "research": [
    {
      "id": "repairagent",
      "shortTitle": "Embodied planning & recovery",
      "title": "Planning and Recovery under Embodied Failures",
      "subtitle": "RepairAgent · CSI-Agent Lab · ICML 2026",
      "image": "assets/repairagent_icml_panda.png",
      "imageAlt": "Conceptual illustration of robot execution feedback and recovery decisions after a failed action",
      "paragraphs": [
        "I implemented the RepairAgent baseline for our ICML 2026 work and adapted its generate–repair–revise loop to embodied robot control in RLBench and Genesis.",
        "I designed recovery feedback using failed statements, scene and gripper states, execution history, and task constraints. The recovery pipeline preserved completed actions and revised the remaining program from the state reached after a failure.",
        "This led me to ask how a world model could predict the effects of familiar actions when physical conditions change."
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
        "I reproduced GRAM (Generative Recursive reAsoning Models) on N-Queens, Graph Coloring, and Sudoku, implementing prior/posterior heads, stochastic latent sampling, KL regularization, and training and evaluation pipelines.",
        "In the settings I evaluated, many failures occurred because no correct candidate was generated. I examined candidate generation and selection separately, and studied how noise distributions, recursion depth, and sample count affected reasoning accuracy and solution diversity."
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
      "title": "Efficient VLA Inference for Robotic Action Generation",
      "subtitle": "π₀ VLA · Many-Core NPU · Sep 2026–Present",
      "image": "assets/example.jpg",
      "imageAlt": "Conceptual VLA dataflow from vision-language prefix states to repeated action refinement on an NPU",
      "paragraphs": [
        "I optimized π₀ inference on a many-core NPU by examining the different execution patterns of its VLM backbone and action expert. The resulting optimizations reduced median action-chunk latency from 800.93 to 707.06 ms (11.72%), with the same context length and refinement steps.",
        "The VLM backbone processes the observation context once, while the action expert repeatedly refines an action chunk using the same prefix KV. I designed different fusion and data-reuse strategies for these two stages, reducing intermediate writes and repeated prefix-KV movement."
      ],
      "links": [],
      "detailsTitle": "Optimization details",
      "details": [
        {
          "title": "Model-Level Dataflow",
          "paragraphs": [
            "The VLM processes an 832-token observation prefix once per action chunk. Across ten refinement steps, the action expert updates a 64-token suffix while reusing the same prefix KV. I used this execution pattern to distinguish data that must be recomputed from data that remains valid."
          ]
        },
        {
          "title": "Shape-Aware Compute Mapping",
          "paragraphs": [
            "Profiling showed that the VLM projections were compute-bound, while repeated expert execution was more sensitive to memory traffic. I expanded the attention KV block from 32 to 64 tokens, with the query block fixed at 32, to reduce KV traversals and output rescaling steps."
          ]
        },
        {
          "title": "Fusion and State Reuse",
          "paragraphs": [
            "I fused VLM Gate–GELU in the matmul epilogue and completed full-K accumulation before applying Expert Gate–GELU and Up–Multiply. I also implemented page-mapped prefix-KV reuse with NoC reader and circular-buffer coordination, reducing intermediate writes and repeated prefix movement."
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
        "I designed and implemented evaluation tasks in BEHAVIOR-1K/OmniGibson for Context Adaptability and Scenario Flexibility. These included transferring familiar tool functions to changed contexts, with variations in tool selection and scraper orientation.",
        "I also introduced time-dependent power-outage conditions during cake preparation and implemented state restoration so alternative plans could be compared from the same initial state."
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
        "Through weekly seminars, I studied deep reinforcement learning, model-based RL, world models, diffusion models, and flow-based generative models.",
        "I also conducted Diffusion Posterior Sampling experiments for denoising and inpainting and presented the results in a lab seminar. This experience introduced me to learned dynamics and generative modeling for prediction and decision making."
      ]
    }
  ],
  "publications": [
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
      "contribution": "Implemented and evaluated the RepairAgent baseline in embodied environments, focusing on failure detection, recovery from changed environment states, and continuation of partially completed tasks.",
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
      "title": "Model Compression for NPU Deployment",
      "meta": "STOB League 2025",
      "description": "Developed a joint bad-pixel detection, correction, and demosaicing model. Applied INT4 GPTQ quantization and SparseGPT pruning, achieving 11.43× compression, 87.5% lower memory usage, and 63.6% lower inference latency with approximately 1 dB PSNR degradation."
    },
    {
      "title": "CUDA Kernel Optimization",
      "meta": "Parallel Computer Architecture & Programming",
      "description": "Implemented tiled GEMM with 32×32 shared-memory tiles, achieving up to 1.96× speedup over a global-memory baseline through increased data reuse."
    }
  ]
};
