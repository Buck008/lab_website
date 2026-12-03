<a id="edgellm"></a>
## EdgeLLM Transformer Accelerator [[1]](#ref-1)

Large language models (LLMs) have permeated many aspects of our lives. Edge deployment has attracted strong industry interest because of its potential benefits for privacy, reliability, and cost. However, it presents three main challenges.

* EMA-Limited Prefill and Decode Efficiency
* Bottlenecks in Multi-Request Inference
* Underutilization from Non-MAC Operations

We design a rDXE (ring-based Decoder eXecution Engine) system to tackle these challenges.

<img src="/images/research/circuit4ai/rDXE.png" alt="Architecture of the ring-based decoder execution engine" style="display:block; margin: 0 auto; width:60%; max-width:720px;" />

We fabricated the accelerator in Intel 16 nm technology.

<img src="/images/research/circuit4ai/edgellm_chip.png" alt="Die photograph of the 16 nm EdgeLLM accelerator" style="display:block; margin: 0 auto; width:60%; max-width:720px;" />

## Transformer SW-HW Co-Exploration

We co-explore edge Transformer architectures and a custom systolic-array accelerator to balance accuracy, time-to-first-token, energy, and area. For each candidate design, we map model parameters onto hardware configurations and evaluate performance, timing, power, and area with an analytic loop and OpenROAD. The resulting design space highlights trade-offs between speed, efficiency, and area to guide practical choices.

<img src="/images/research/circuit4ai/sw_hw_coop.png" alt="Software-hardware co-exploration flow for edge Transformer architectures" style="display:block; margin: 0 auto; width:100%; max-width:720px;" />

<a id="adamx"></a>
## AdaMX: Adaptive Heterogeneity-Aware Microscaling for Efficient Low-Bit LLM Inference [[2]](#ref-2)

Microscaling (MX) formats have become the standard for low-bit LLM inference, but MXFP4 still loses substantial accuracy. We find that quantization needs vary at two levels. Across blocks, the best element format and precision-recovery scheme differ. Across operands, weights and activations call for different encodings.

AdaMX (Adaptive Microscaling) is a data format and accelerator built on these observations. It adapts precision recovery for each block and uses different representations for weights and activations, without increasing the equivalent bit width (EBW). The same design supports two block sizes: one for higher accuracy, and one with a lower EBW that reduces storage.

<img src="/images/research/circuit4ai/adamx_formats.png" alt="Bit layouts of MX-family formats compared with AdaMX, which splits the shared scale into a narrower scale and per-block metadata" style="display:block; margin: 0 auto; width:100%; max-width:720px;" />

Across a range of LLMs, AdaMX recovers much of the accuracy that MXFP4 and NVFP4 lose, and it also generalizes to multimodal models. We validated the hardware cost with an AI accelerator prototype that includes the AdaMX decoders, computing units, and quantization logic.

The work has been accepted at HPCA 2027; [read the preprint on arXiv](https://arxiv.org/abs/2608.03867).

<a id="ref-1"></a>
[1] G. Tao, J. Luo, S. Liu, A. Li, G. Kielian, K. Lei, Q. Zhang, D. Sylvester, M. Saligane, "A 11.16μJ/token Edge LLM Accelerator with Scalable Ring-based Configuration for Token-wise Pipelining in 16nm FinFET," IEEE Custom Integrated Circuits Conference (CICC) 2026.

<a id="ref-2"></a>
[2] J. Luo, X. Jiang, T.-H. Wen, R. Qi, M. Chu, H. Wu, G. Kielian, B. Laurie, Q. Zhang, Q. Cheng, D. Sylvester, M. Saligane, "AdaMX: Adaptive Heterogeneity-Aware Microscaling for Efficient Low-Bit LLM Inference," IEEE International Symposium on High-Performance Computer Architecture (HPCA) 2027, accepted. [Paper (arXiv)](https://arxiv.org/abs/2608.03867).
