# 遗忘函子　`def.forgetful-functor`　·　说明
根 `../`

**忠实但通常不满**：底层映射未必保持结构。$\mathbf{Top}\to\mathbf{Set}$、$\mathbf{Ab}\to\mathbf{Set}$ 都忠实而不满（见 `prop.forgetful-faithful-not-full`）。

自由群、自由向量空间分别给出相应遗忘函子的左伴随。对于 $U:\mathbf{Top}\to\mathbf{Set}$，令 $D$ 赋予离散拓扑，$J$ 赋予密着拓扑，则 $D\dashv U\dashv J$，因为从离散空间出发的映射与到密着空间的映射总是连续的。这些伴随见 `prop.forgetful-adjoints-examples`。

$U$ 既是右伴随又是左伴随，因此既保极限又保余极限。从群、向量空间等代数结构到集合的遗忘函子保极限（见 `prop.forgetful-preserves-limits`），但一般不保余极限。例如 $\mathbf{Ab}\to\mathbf{Set}$ 不保二元余积，见 `prop.set-top-ab-complete`。
