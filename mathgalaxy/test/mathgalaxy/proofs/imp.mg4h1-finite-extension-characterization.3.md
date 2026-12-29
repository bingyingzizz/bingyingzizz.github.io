# 用基给出域生成集，再用单扩张控制次数
`imp.mg4h1-finite-extension-characterization` · 推出 · strong 边 · 根 `../`

`thm.simple-algebraic-degree` 单生成代数扩张的次数公式 + `cor.compositum-degree` 有限复合域的次数上界 + `thm.steinitz` Steinitz 交换引理 + `prop.generated-field-iterated` 多个元素生成域的逐步构造 + `def.compositum` 复合域 → `thm.finite-extension-characterization` 有限扩张的刻画

**从 3 到 1。** 若生成集为空，则 $K=F$。否则由 `thm.simple-algebraic-degree`，各单扩张 $F(\alpha_i)/F$ 的次数 $d_i$ 有限。令 $K_0=F$，$K_i=F(\alpha_1,\ldots,\alpha_i)$。由分步生成公式，$K_i=K_{i-1}(\alpha_i)$。含 $K_{i-1}$ 与 $\alpha_i$ 的子域必含 $F(\alpha_i)$，反过来含 $F(\alpha_i)$ 的子域当然含 $\alpha_i$。因此 $K_i$ 是同时包含 $K_{i-1}$ 和 $F(\alpha_i)$ 的最小子域，即这两个域的复合域。由 

> 续见 proofs/imp.mg4h1-finite-extension-characterization.4.md
