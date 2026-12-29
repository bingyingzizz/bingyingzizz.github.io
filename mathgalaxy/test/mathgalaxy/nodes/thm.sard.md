# Sard 定理　`thm.sard`
定理（Sard）：临界值集是零测集
layer 36 · 定理 · 多元微分 · 数学分析
[在星图里打开](../#n=thm.sard)　·　[节点索引](../index.md)

设 $n,m\ge1$，$U \subseteq \mathbb{R}^{n}$ 开，$f : U \to \mathbb{R}^{m}$ 是 $C^{k}$ 且 $k \ge \max\{ n - m + 1,\ 1 \}$（$C^{\infty}$ 时自然满足）。则 $f$ 的**临界值**全体

$$f\bigl( \{ x \in U : \operatorname{rank} Df(x) < m \} \bigr) \subseteq \mathbb{R}^{m}$$

是 $\mathbb{R}^{m}$ 中的**零测集**（`def.null-set`，Lebesgue 测度为零）。

## 为什么成立（入边，证明在 proofs/）
- …另有入边，续页见 [第 2 页](./thm.sard.2.md)

refs: A. Sard, The Measure of the Critical Values of Differentiable Maps, Bull. Amer. Math. Soc. 48 (1942), 883–890；J. Milnor, Topology from the Differentiable Viewpoint, §3；D. Azagra, J. Ferrera and J. Gómez-Gil, The Morse-Sard theorem revisited, arXiv:1511.05822, Theorem 2.1 (Kneser–Glaeser)

> 说明见 `notes/thm.sard.md`

引用：`thm.sard`（内容 v1.0.0）· CC BY 4.0 [LICENSE.txt](../LICENSE.txt)
