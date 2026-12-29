# 逐个合并可分生成元
`imp.primitive-element` · 推出 · strong 边 · 根 `../`

`prop.primitive-element-one-separable` 本原元的线性选取 + `cor.finite-field-extension-simple` 有限域的有限扩张是单扩张 + `prop.generated-field-iterated` 多个元素生成域的逐步构造 + `thm.finite-extension-characterization` 有限扩张的刻画 → `thm.primitive-element` 本原元定理

若 $F$ 有限，由 `cor.finite-field-extension-simple` 即得，此时不需要可分性。设 $F$ 无限。由有限扩张的刻画，有限扩张 $E/F$ 是代数扩张，$E$ 的所有元素都在 $F$ 上代数。从 $\gamma_1=\alpha_1$ 开始。设已有 $\gamma_i\in E$ 使 $F(\gamma_i)=F(\alpha_1,\ldots,\alpha_i)$，其中 $i<r$。$\gamma_i$ 在 $F$ 上代数，$\alpha_{i+1}$ 在 $F$ 上可分。由 `prop.primitive-element-one-separable`，避开有限多个例外值，可选 $t\in F$ 使 $\gamma_{i+1}=\gamma_i+t\alpha_{i+1}$ 满足

> 续见 proofs/imp.primitive-element.2.md
