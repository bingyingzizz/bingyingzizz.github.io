# 用 Thom 类的纤维归一化证明自然性与直和公式
`imp.euler-class-properties` · 推出 · strong 边 · 根 `../`

`def.euler-class` Euler 类 + `def.oriented-vector-bundle` 定向向量丛 + `thm.homotopy-invariance` 同伦不变性 → `prop.euler-class-properties` Euler 类的基本性质

**直和。** 设 $p_1,p_2$ 是 $E\oplus E'$ 到两个因子的投影。$p_1^{-1}(E_0)$ 与 $p_2^{-1}(E'_0)$ 都是开集，它们的并是 $(E\oplus E')_0$，所以相对杯积给出
$$w=p_1^*u_E\smile p_2^*u_{E'}\in H^{k+l}\bigl(E\oplus E',(E\oplus E')_0;\mathbb Z\bigr).$$
在每根纤维上，$w$ 限制为两个因子的正向生成元的叉积。它是生成元，与直和定向的生成元相差符号 $\varepsilon$。$\varepsilon$ 只依赖秩和叉积的符号约定，在 Milnor–Stasheff 附录 A 的约定下为 $(-1)^{kl}$，通常无额外符号的叉积约定下为 $1$。由唯一性，$w=\varepsilon u_{E\oplus E'}$。记 $E\oplus E'$ 的零截面为 $\sigma$，则 $p_1\circ\sigma$ 与 $p_2\circ\sigma$ 分别是 $E$ 与 $E'$ 的零截面，沿 $\sigma$ 拉回得 

> 续见 proofs/imp.euler-class-properties.4.md
