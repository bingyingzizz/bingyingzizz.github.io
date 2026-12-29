# 非空紧度量空间上连续实函数的有界性、确界原理与列紧性 $\implies$ 取到最值
`imp.bounded-evt` · 推出 · strong 边 · 根 `../`

`prop.continuous-bounded-on-compact` 紧集上连续 ⟹ 有界 + `thm.real-ordered-field` ℝ 是完备有序域 + `thm.metric-compact-equiv` 紧的三个等价刻画 + `thm.squeeze` 夹逼定理 + `prop.limit-basic` 极限的基本性质 + `def.metric-continuity` 度量空间的连续 → `thm.evt` 最值定理

。极限唯一，故 $f(x^{*}) = M$。
4. 于是 $f(x^{*}) = M = \sup f(X) \ge f(x)$ 对一切 $x \in X$ 成立，即 $x_{\max} = x^{*}$。

> 续见 proofs/imp.bounded-evt.4.md
