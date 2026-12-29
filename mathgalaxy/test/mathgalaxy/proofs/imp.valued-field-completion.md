# 在 Cauchy 等价类上逐项延拓域运算
`imp.valued-field-completion` · 推出 · strong 边 · 根 `../`

`def.absolute-value` 域上的绝对值 + `thm.metric-completion` 度量完备化定理 + `prop.limit-arithmetic` 极限的四则运算与保序性 + `def.field` 域 + `def.nonarch-absolute-value` 非 Archimedes 绝对值 → `thm.valued-field-completion` 绝对值域的完备化

**度量模型。** 由绝对值的正定性、乘法性和三角不等式，有 $|1|=|-1|=1$，故 $d(x,y)=|x-y|$ 是距离。根据度量完备化定理，可先将 $\widehat F$ 取为 Cauchy 列的等价类，嵌入 $i:F\to\widehat F$ 取常值列的类。令零元为 $i(0)$，并定义

$$|[a_n]|_{\widehat F}=\widehat d([a_n],0)=\lim_{n\to\infty}|a_n|.$$

此值由距离给出，故良定义，并且仅在等价类为零时为零。常值列的绝对值不变。

**域运算。** 加法、取负逐项定义，保持 Cauchy 性及等价关系。相乘也逐项定义：Cauchy 列有界，因为尾部在某个单位球中，余下仅有限项；由三角不等式，

> 续见 proofs/imp.valued-field-completion.2.md
