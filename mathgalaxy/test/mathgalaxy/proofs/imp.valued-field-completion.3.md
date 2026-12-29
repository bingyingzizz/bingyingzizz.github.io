# 在 Cauchy 等价类上逐项延拓域运算
`imp.valued-field-completion` · 推出 · strong 边 · 根 `../`

`def.absolute-value` 域上的绝对值 + `thm.metric-completion` 度量完备化定理 + `prop.limit-arithmetic` 极限的四则运算与保序性 + `def.field` 域 + `def.nonarch-absolute-value` 非 Archimedes 绝对值 → `thm.valued-field-completion` 绝对值域的完备化

$$|a_n^{-1}-a_m^{-1}|=\frac{|a_n-a_m|}{|a_n|\,|a_m|}$$

知最终逐项取逆仍为 Cauchy 列（前面有限项任选非零值），与原列的乘积最终等于 $1$，故其等价类是 $x$ 的逆元。于是完备化具有域结构。

**连续与唯一。** 上述加法、乘法估计在延拓后仍成立：在任意点附近绝对值有界，所以二元运算连续；非零点附近绝对值另有正下界，逆元估计给出取逆连续性。由于 $F$ 在完备化中稠密，任意 $x,y$ 都可由 $F$ 中的序列逼近，连续延拓的和与积只能是这些序列对应和与积的极限，故域结构唯一。与距离相容的绝对值只能是到零的距离。

> 续见 proofs/imp.valued-field-completion.4.md
