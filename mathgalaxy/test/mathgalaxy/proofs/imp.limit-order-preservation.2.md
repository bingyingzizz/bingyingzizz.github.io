# 若极限次序颠倒，用半个差距选误差导出矛盾
`imp.limit-order-preservation` · 推出 · strong 边 · 根 `../`

`def.sequence-limit` 数列极限 + `def.function-limit` 函数极限 + `def.function-limit-onesided` 单侧极限 → `prop.limit-order-preservation` 极限的保序性

**函数。** 设 $f(t)\le g(t)$ 在所给去心邻域内成立而 $A>B$。取 $\varepsilon=(A-B)/2>0$，由两个极限分别选取 $\delta_1,\delta_2>0$，则对 $t\in D$、$0<|t-x_0|<\min(\delta_0,\delta_1,\delta_2)$ 有
$$f(t)>A-\varepsilon=B+\varepsilon>g(t).$$
由于 $x_0$ 是 $D$ 的聚点，这样的点存在，与假设矛盾。故 $A\le B$。单侧版本只需把 $D$ 换为满足聚点条件的一侧定义域，论证不变。

> 「保序性」之所以结论是 $\le$ 而不是 $<$，看证明的最后一步就明白了：反证法只排除了 $A > B$。
