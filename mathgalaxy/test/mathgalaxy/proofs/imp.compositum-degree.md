# 经逐步基变换的次数估计
`imp.compositum-degree` · 推出 · strong 边 · 根 `../`

`thm.tower-degree` 有限扩张的塔式次数公式 + `lem.minimal-polynomial-base-change` 扩大基域后的极小多项式 + `thm.steinitz` Steinitz 交换引理 + `thm.simple-algebraic-degree` 单生成代数扩张的次数公式 + `def.compositum` 复合域 + `prop.generated-field-iterated` 多个元素生成域的逐步构造 → `cor.compositum-degree` 有限复合域的次数上界

取 $K_1$ 的一组 $F$-基作为生成元，写 $K_1=F(a_1,\ldots,a_r)$。由生成域的最小性，复合域包含 $K_2(a_1,\ldots,a_r)$。反过来，包含 $K_2$ 与各 $a_i$ 的子域也包含 $K_1$，故 $K_1K_2=K_2(a_1,\ldots,a_r)$。由于 $[K_1:F]=r$，由 Steinitz 交换定理，$1,a_i,\ldots,a_i^r$ 这 $r+1$ 个向量线性相关，故每个 $a_i$ 都在 $F$ 上代数。由分步生成公式，从 $F$ 与 $K_2$ 出发分别逐个添加 $a_i$，就得到以 $K_1$ 与 $K_1K_2$ 为顶的两

> 续见 proofs/imp.compositum-degree.2.md
