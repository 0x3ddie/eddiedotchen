---
# The resume PDF this file was transcribed from. When public/Edward-Chen-Resume.pdf
# changes, update this file to say what the new PDF says and set the new hash
# (shasum -a 256 public/Edward-Chen-Resume.pdf); the build fails until both match.
pdf: /Edward-Chen-Resume.pdf
pdf_sha256: 7ed6266d52d4da98f9eb07994a796717ae4d023de5576913d50666dd149343d7
---

# Edward Chen | Resume

San Ramon, CA · echen1246@gmail.com · [linkedin.com/in/eddie17](https://linkedin.com/in/eddie17) · [github.com/0x3ddie](https://github.com/0x3ddie) · [eddiechen.xyz](https://eddiechen.xyz/)

[Download PDF](/Edward-Chen-Resume.pdf)

---

## Education

**Arizona State University** | B.S. Data Science\
Expected December 2027 · GPA 3.75 · Dean’s List

**Coursework:** Operating Systems, Data Structures, Deep Learning, Machine Learning, Computer Vision, Linux, Lin. Algebra

---

## Experience

### Age of Learning | Data/AI Engineer Intern
*June 2026 – August 2026 · Los Angeles, CA*

- Built an **internal AI platform in Python and C++** to automate GitLab code reviews and to trace failures to their source across ~200 tables and ~4,000 dbt models; adopted by 4 engineering and data teams.
- Engineered a Snowflake **SQL feature pipeline** (48 engagement and skill-mastery features) powering a personalized **activity recommender** that raised post-lesson continuation by **14%** in an A/B test; used the results to tune and drop features.
- Built an agentic monitoring system in Python for internal reports that uncovered **$4.35M** in misattributed spend.
- Cut platform costs by **~$113K per year** by finding and removing redundant query jobs and software subscriptions.

### [mymelo.org](https://mymelo.org) | Co-Founder, Software Engineer
*April 2025 – June 2026 · San Francisco, CA*

- Trained the melanoma classifier (EfficientNet-B0, 30K dermoscopy images) to **95% recall** at 90% specificity on a held-out split.
- Shipped it in a patient and provider app that won 2nd at **Caltech's HackTech 2025** and was trialed at UCSD-affiliated dermatology; ran 50+ user interviews.
- Built the **Flutter app and Supabase/PostgreSQL backend** (login, row-level security for patient scans) and connected them to a FastAPI model inference service.
- Rebuilt **image storage and edge compression** on AWS S3/Lambda after a launch-day storage failure, cutting median scan-preview load from 5s to 1s and image size by **80%**.

---

## Open Source (merged)

- **PyTorch:** Fixed `torch.compiler.is_exporting()` returning True during `torch.compile` ([#176499](https://github.com/pytorch/pytorch/pull/176499)); made custom-op schemas accept Enum subclasses ([#207096](https://github.com/pytorch/pytorch/pull/207096)); removed Dynamo graph breaks on five bytearray methods ([#204844](https://github.com/pytorch/pytorch/pull/204844), [#205200](https://github.com/pytorch/pytorch/pull/205200))
- **llama.cpp:** Fixed a server crash with grammar and ignore_eos on ([#32377](https://github.com/ggml-org/llama.cpp/pull/32377)); fixed dropped effort setting in /v1/messages ([#32321](https://github.com/ggml-org/llama.cpp/pull/32321))
- **Triton:** Fixed double rounding of fp16/bf16 constants in the compiler frontend and interpreter ([#12778](https://github.com/triton-lang/triton/pull/12778))

---

## Projects

### local-turboquant | PyTorch, Modal, transformers

Repo: [github.com/0x3ddie/local-turboquant](https://github.com/0x3ddie/local-turboquant)

- Implemented Google Research's TurboQuant (ICLR 2026) as a pip-installable library for HF Transformers: 4-bit KV-cache quantization **cuts cache memory by 74%** on Llama 3.1-8B (9.5 GB to 2.5 GB at 73K context) at 0.995 cosine similarity.
- Wrote a fused Triton kernel that runs attention directly on bit-packed keys and values, at the cost of 2.25x decode latency.

### RunescapeRL | Python, C, CUDA, PPO, LSTM

Repo: [github.com/0x3ddie/runescape-agent](https://github.com/0x3ddie/runescape-agent)

- Wrote a game simulator in C around 100x faster than its Python reference and bit-exact to it over 61M game ticks; added CUDA graphs to the PPO update, raising training throughput 11x to ~28K decisions/s on one G4 GPU.
- Trained a 2.5M-parameter PPO agent, rewarded only for levels gained, that learned woodcutting, firemaking and combat with no demonstrations. In simulation it gained **85–89 levels per life**; my best scripted player gained 76.

### murmur | ONNX Runtime, Flutter, SQLite

- **Built an Android app** that reads PDFs aloud with fully **on-device inference**, starting playback in about three seconds.
- Moved inference to a background thread through a modified Flutter/ONNX integration; connected native speech preprocessing through Dart FFI and cached sentence results in SQLite.

### Skeleton Arm | MuJoCo, PPO, Gymnasium, CAD, 3D Printing

Repo: [github.com/0x3ddie/skeleton-arm](https://github.com/0x3ddie/skeleton-arm)

- Designed, assembled and open-sourced a five-joint 3D-printed robot arm with a gripper for about $150 in parts.
- Built its MuJoCo model and Gymnasium tasks; trained a PPO policy that lifts a 380 g can in **500/500 simulated tests**.

---

## Skills

- **Languages:** Python, C, C++, SQL, Java, TypeScript, Dart
- **AI/ML:** PyTorch, JAX, NumPy, Hugging Face Transformers, vLLM/SGLang, ONNX Runtime, FAISS, PPO/GRPO, llama.cpp
- **Inference/GPU:** CUDA/Triton, CUDA Graphs, Quantization, KV-Cache Compression, FlashAttention
- **Cloud/Data:** AWS (S3, Lambda), Modal, Snowflake, dbt, PostgreSQL, Supabase, Docker
- **Tools:** Linux, Git, GitHub Actions, GitLab CI, FastAPI, Flutter, MuJoCo, Hermes Harness
