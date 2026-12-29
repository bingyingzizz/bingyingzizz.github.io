# 用基给出域生成集，再用单扩张控制次数
`imp.mg4h1-finite-extension-characterization` · 推出 · strong 边 · 根 `../`

`thm.simple-algebraic-degree` 单生成代数扩张的次数公式 + `cor.compositum-degree` 有限复合域的次数上界 + `thm.steinitz` Steinitz 交换引理 + `prop.generated-field-iterated` 多个元素生成域的逐步构造 + `def.compositum` 复合域 → `thm.finite-extension-characterization` 有限扩张的刻画

`cor.compositum-degree`，从 $[K_0:F]=1$ 出发逐次得到
$$[K_i:F]\le [K_{i-1}:F]\,d_i\le d_1\cdots d_i.$$
于是 $K=K_n$ 在 $F$ 上有限。

> 扩张 $K/F$ 有限，等价于它是有限生成的代数扩张，也等价于 $K$ 由有限多个在 $F$ 上代数的元素生成。
