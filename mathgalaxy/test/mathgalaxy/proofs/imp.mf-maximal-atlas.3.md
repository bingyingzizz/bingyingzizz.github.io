# 借覆盖逐点比较新增图卡，证明极大延拓唯一
`imp.mf-maximal-atlas` · 推出 · strong 边 · 根 `../`

`def.manifold-chart` 图卡 → `prop.maximal-atlas` 极大图册

**关于 4（极大）。** 设 $\mathcal{B} \supseteq \mathcal{A}^{+}$ 是图册，取 $(V,\theta) \in \mathcal{B}$。

由 $\mathcal{A} \subseteq \mathcal{A}^{+} \subseteq \mathcal{B}$ 与 $\mathcal{B}$ 内两两相容，$(V,\theta)$ 与 $\mathcal{A}$ 中每张卡相容，故 $(V,\theta) \in \mathcal{A}^{+}$。

于是 $\mathcal{B} = \mathcal{A}^{+}$。

**唯一性（陈述末句）。** 若 $\mathcal{A}_{1}^{+}, \mathcal{A}_{2}^{+}$ 都是包含 $\mathcal{A}$ 的极大图册，则两者中每张卡均与原图册相容，故两者都包含于上面构造的图册中。由极大性， $\mathcal{A}_{1}^{+}$ 就是所构造的图册，故 $\mathcal{A}_{2}^{+} \subseteq \mathcal{A}_{1}^{+}$；同理由 $\mathcal{A}_{2}^{+}$ 的极大性得反向包含，故两者相等。

> 续见 proofs/imp.mf-maximal-atlas.4.md
