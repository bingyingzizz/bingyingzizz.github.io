# 经逐步基变换的次数估计
`imp.compositum-degree` · 推出 · strong 边 · 根 `../`

`thm.tower-degree` 有限扩张的塔式次数公式 + `lem.minimal-polynomial-base-change` 扩大基域后的极小多项式 + `thm.steinitz` Steinitz 交换引理 + `thm.simple-algebraic-degree` 单生成代数扩张的次数公式 + `def.compositum` 复合域 + `prop.generated-field-iterated` 多个元素生成域的逐步构造 → `cor.compositum-degree` 有限复合域的次数上界

个域塔。每步的 $a_i$ 在两边的前一层上仍代数，由单生成扩张的次数公式，两个域塔中相应的单扩张均为有限扩张。由于 $F(a_1,\ldots,a_{i-1})\subseteq K_2(a_1,\ldots,a_{i-1})$，由 `lem.minimal-polynomial-base-change`，换底后极小多项式的次数不会增大，故第二个域塔每步的扩张次数不超过第一个域塔的相应次数。由塔公式相乘得 $[K_1K_2:K_2]\le[K_1:F]$，再乘 $[K_2:F]$。 ∎

> 同一扩域中的两个有限中间扩张 $K_1/F$、$K_2/F$ 满足 $[K_1K_2:F]\le[K_1:F][K_2:F]$。
