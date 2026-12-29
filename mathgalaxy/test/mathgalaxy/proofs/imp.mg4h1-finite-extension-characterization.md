# 用基给出域生成集，再用单扩张控制次数
`imp.mg4h1-finite-extension-characterization` · 推出 · strong 边 · 根 `../`

`thm.simple-algebraic-degree` 单生成代数扩张的次数公式 + `cor.compositum-degree` 有限复合域的次数上界 + `thm.steinitz` Steinitz 交换引理 + `prop.generated-field-iterated` 多个元素生成域的逐步构造 + `def.compositum` 复合域 → `thm.finite-extension-characterization` 有限扩张的刻画

**从 1 到 2。** 取 $K$ 在 $F$ 上的一组基 $v_1,\ldots,v_d$。对任意 $a\in K$，由 `thm.steinitz`，$d+1$ 个向量 $1,a,\ldots,a^d$ 必线性相关。因此存在不全为零的 $c_i\in F$ 使 $\sum_{i=0}^d c_i a^i=0$，即 $a$ 在 $F$ 上代数。另一方面，含 $F$ 和全部 $v_i$ 的子域必含它们的所有 $F$-线性组合，因而就是 $K$。所以这组基也是有限的域生成集。

> 续见 proofs/imp.mg4h1-finite-extension-characterization.2.md
