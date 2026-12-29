# 有理数逼近与强三角不等式
`imp.p-adic-value-group` · 推出 · strong 边 · 根 `../`

`thm.p-adic-completion` p 进完备化的域结构及绝对值延拓 + `def.p-adic-absolute-value` p 进绝对值 + `def.p-adic-valuation` 有理数上的 p 进赋值 → `lem.p-adic-value-group` p 进绝对值的值群

由完备化定理，绝对值延拓到 $\mathbb Q_p$ 上。给定 $x\ne0$，利用 $\mathbb Q$ 在其完备化中的稠密性，取 $q\in\mathbb Q$ 使 $|x-q|_p<|x|_p$。强三角不等式给出 $|q|_p\le |x|_p$。若不等式是严格的，对 $x=q+(x-q)$ 用强三角不等式将得到 $|x|_p<|x|_p$，矛盾。

因此 $|q|_p=|x|_p$，它是 $p$ 的一个幂。反过来，有理数 $p^m$ 实现每个值 $p^{-m}$（$m\in\mathbb Z$）。在 $\mathbb Q$ 上，所得的 $\operatorname{ord}_p$ 与有理数的 $p$ 进赋值一致。
