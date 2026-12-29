# 加入“至少有 $n$ 个元素”的语句并用紧致性
`imp.finiteness-not-first-order` · 推出 · strong 边 · 根 `../`

`thm.compactness` 紧致性定理 + `def.satisfaction` 满足关系 → `cor.finiteness-not-first-order` 有限性不能由一阶语句刻画

**第 2 条。** 对每个 $N\ge1$，都有论域恰含 $N$ 个元素的 $\mathcal L$ 结构。例如把所有常元解释为同一个固定元素，把函数符号解释为取该元素的常值映射，把关系符号解释为空关系。若 $\Sigma$ 的模型恰为所有论域有限的结构，则 $\Sigma$ 满足第 1 条的假设，从而有无限模型，矛盾。单个语句 $\sigma$ 的情形取 $\Sigma=\{\sigma\}$。

**第 3 条。** 语句集 $\{\theta_n:n\ge2\}$ 的模型恰为论域无限的结构。若单个语句 $\tau$ 的模型也恰为这些结构，则 $\neg\tau$ 的模型恰为论域有限的结构，与第 2 条矛盾。∎
