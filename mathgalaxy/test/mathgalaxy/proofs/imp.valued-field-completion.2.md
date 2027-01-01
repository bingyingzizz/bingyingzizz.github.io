# 在 Cauchy 等价类上逐项延拓域运算
`imp.valued-field-completion` · 推出 · strong 边 · 根 `../`

`def.absolute-value` 域上的绝对值 + `thm.metric-completion` 度量完备化定理 + `prop.limit-arithmetic` 极限的四则运算与绝对值 + `def.field` 域 + `def.nonarch-absolute-value` 非 Archimedes 绝对值 + `prop.limit-order-preservation` 极限的保序性 → `thm.valued-field-completion` 绝对值域的完备化

**域运算。** 加法、取负逐项定义，保持 Cauchy 性及等价关系。相乘也逐项定义：Cauchy 列有界，因为尾部在某个单位球中，余下仅有限项；由三角不等式，

$$|a_nb_n-a_mb_m|\le |a_n|\,|b_n-b_m|+|b_m|\,|a_n-a_m|.$$

故逐项乘积是 Cauchy 列。同理若 $(a'_n),(b'_n)$ 分别与原列等价，

$$|a_nb_n-a'_nb'_n|\le |a_n|\,|b_n-b'_n|+|b'_n|\,|a_n-a'_n|\longrightarrow0,$$

所以乘法良定义。各环公理逐项继承自 $F$。

> 续见 proofs/imp.valued-field-completion.3.md
