# 确界原理 + 二项式 $\implies$ n 次方根存在
`imp.nth-root` · 推出 · strong 边 · 根 `../`

`def.bound` 界与确界 + `prop.order-rules` 序与四则运算 + `prop.power-rules` 指数律与幂的单调性 + `prop.nonnegative-power-monotone` 非负底数的正整数幂严格递增 + `thm.binomial` 二项式定理 + `thm.bernoulli` Bernoulli 不等式 → `thm.nth-root` n 次方根

$$(b+h)^{n} = \sum_{k=0}^{n} \binom{n}{k} b^{n-k} h^{k} \le b^{n} + h \sum_{k=1}^{n} \binom{n}{k} b^{n-k} \le b^{n} + h(b+1)^{n} < a,$$

故 $b + h \in S$，与 $b = \sup S$ 矛盾。

若 $b^{n} > a$：取 $h=\frac12\min\{b,(b^n-a)/(nb^{n-1})\}>0$，于是 $h<b$ 且 $nhb^{n-1}<b^n-a$。由 Bernoulli（$x = -h/b \ge -1$），

$$(b-h)^{n} = b^{n}\left(1 - \frac{h}{b}\right)^{n} \ge b^{n}\left(1 - \frac{nh}{b}\right) = b^{n} - n h b^{n-1} > a.$$

于是任何 $t \in S$ 都满足 $t^{n} \le a < (b-h)^{n}$，故 $t < b - h$（非负底数的正整数幂严格递增）。即 $b - h$ 是 $S$ 的上界，与 $b$ 最小矛盾。

> 续见 proofs/imp.nth-root.3.md
