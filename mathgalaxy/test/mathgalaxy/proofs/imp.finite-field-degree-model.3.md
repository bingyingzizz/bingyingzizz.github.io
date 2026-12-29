# 先指定基域的嵌入，再延拓基域恒等映射
`imp.finite-field-degree-model` · 推出 · strong 边 · 根 `../`

`thm.finite-field-existence` 有限域的存在性 + `thm.finite-field-subfield` 有限域的子域判据 + `thm.finite-field-cardinality` 有限域的元素个数 + `thm.finite-field-unique` 有限域的唯一性 + `thm.splitting-field-unique` 分裂域的唯一性 → `prop.finite-field-degree-model` 有限域扩张的次数与分裂域

由有限域的分裂域刻画，$q^n$ 元域中每个元素都是 $X^{q^n}-X$ 的根。因此它也是该多项式在 $F$ 上的分裂域。反之，任何这样的分裂域都由分裂域唯一性与刚构造的域同构，故元素个数为 $q^n$。这里延拓的是 $F$ 上的恒等映射，所以同构固定整个 $F$。

> 给定 $q$ 元域 $F$ 及 $n\ge1$，存在次数为 $n$ 的扩张 $E/F$；其次数为 $n$、元素个数为 $q^n$、是 $X^{q^n}-X$ 在 $F$ 上的分裂域三者等价。任意两个这样的扩张在基域 $F$ 上同构。
