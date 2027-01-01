# 在 Cauchy 等价类上逐项延拓域运算
`imp.valued-field-completion` · 推出 · strong 边 · 根 `../`

`def.absolute-value` 域上的绝对值 + `thm.metric-completion` 度量完备化定理 + `prop.limit-arithmetic` 极限的四则运算与绝对值 + `def.field` 域 + `def.nonarch-absolute-value` 非 Archimedes 绝对值 + `prop.limit-order-preservation` 极限的保序性 → `thm.valued-field-completion` 绝对值域的完备化

由距离定义和实数极限四则运算，$|xy|_{\widehat F}=|x|_{\widehat F}|y|_{\widehat F}$，且 $\widehat d(x,y)=|x-y|_{\widehat F}$。从原三角不等式取极限得延拓后的三角不等式；若原来满足强三角不等式，对 $\max(|a_n|,|b_n|)$ 取极限（$\max$ 为连续函数）也得延拓后的强三角不等式。

若 $x=[a_n]\ne0$，则充分大时 $|a_n|\ge|x|_{\widehat F}/2>0$。由

$$|a_n^{-1}-a_m^{-1}|=\frac{|a_n-a_m|}{|a_n|\,|a_m|}$$

> 续见 proofs/imp.valued-field-completion.4.md
