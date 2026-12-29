# 确界原理 + 二项式 $\implies$ n 次方根存在
`imp.nth-root` · 推出 · strong 边 · 根 `../`

`def.bound` 界与确界 + `prop.order-rules` 序与四则运算 + `prop.power-rules` 指数律与幂的单调性 + `prop.nonnegative-power-monotone` 非负底数的正整数幂严格递增 + `thm.binomial` 二项式定理 + `thm.bernoulli` Bernoulli 不等式 → `thm.nth-root` n 次方根

由「非负底数的正整数幂严格递增」，若根存在则唯一。若 $a=0$，唯一非负根为 $0$。以下设 $a>0$。

令 $S := \{ t \in K : t \ge 0,\ t^{n} \le a \}$。

$0 \in S$；且 $t > \max\{1, a\}$ 时 $t^{n} \ge t > a$，故 $\max\{1,a\}$ 是上界。

由确界原理，$b := \sup S$ 存在。

又 $t_{0} := \min\{a,1\}/2$ 满足 $t_{0} > 0$、$t_{0}^{n} \le t_{0} < a$，故 $t_{0} \in S$，从而 $b \ge t_{0} > 0$。

**断言 $b^{n} = a$。** 反设 $b^{n} \ne a$。

若 $b^{n} < a$：取 $h=\frac12\min\{1,(a-b^n)/(b+1)^n\}>0$，从而 $h<1$ 且 $h(b+1)^n<a-b^n$。由二项式定理，

> 续见 proofs/imp.nth-root.2.md
