# 从生成元得到多项式，由余式基反向恢复扩张
`imp.finite-field-irreducible-existence` · 推出 · strong 边 · 根 `../`

`prop.finite-field-degree-model` 有限域扩张的次数与分裂域 + `cor.finite-field-extension-simple` 有限域的有限扩张是单扩张 + `thm.simple-algebraic-degree` 单生成代数扩张的次数公式 + `prop.poly-quotient-field-iff-irreducible` 不可约与商环成域 + `prop.polynomial-quotient-basis` 多项式商环的余式基 + `prop.algebraic-minimal-polynomial` 代数元的极小多项式与求值核 + `thm.finite-extension-characterization` 有限扩张的刻画 → `thm.finite-field-irreducible-existence` 有限域上任意次数的不可约多项式

次数为 $n$。再用第一段的有限域扩张判据，它与 $E$ 在 $\mathbb F_q$ 上同构。

> 对素数幂 $q$ 与任意整数 $n\ge1$，存在首一的 $n$ 次不可约多项式 $f\in\mathbb F_q[X]$；任一个这样的 $f$ 都给出固定基域的商域模型 $\mathbb F_q[X]/(f)\cong\mathbb F_{q^n}$。
