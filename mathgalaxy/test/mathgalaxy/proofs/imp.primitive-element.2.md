# 逐个合并可分生成元
`imp.primitive-element` · 推出 · strong 边 · 根 `../`

`prop.primitive-element-one-separable` 本原元的线性选取 + `cor.finite-field-extension-simple` 有限域的有限扩张是单扩张 + `prop.generated-field-iterated` 多个元素生成域的逐步构造 + `thm.finite-extension-characterization` 有限扩张的刻画 → `thm.primitive-element` 本原元定理

 $F(\gamma_{i+1})=F(\gamma_i,\alpha_{i+1})$。由生成域的逐步构造，
$$F(\gamma_i,\alpha_{i+1})=F(\gamma_i)(\alpha_{i+1})=F(\alpha_1,\ldots,\alpha_i)(\alpha_{i+1})=F(\alpha_1,\ldots,\alpha_{i+1}).$$
归纳到 $i=r$ 便得 $E=F(\gamma_r)$。

> 续见 proofs/imp.primitive-element.3.md
