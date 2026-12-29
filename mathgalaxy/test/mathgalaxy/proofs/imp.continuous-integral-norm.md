# 把连续过渡压缩到一点
`imp.continuous-integral-norm` · 推出 · strong 边 · 根 `../`

`cor.heine-borel` 有界闭 ⟺ 紧（ℝⁿ） + `thm.real-complete-metric` ℝ 是完备度量空间 + `thm.ck-complete` C(K,E) 完备 + `thm.evt` 最值定理 + `prop.abs-properties` 绝对值的运算性质 + `thm.triangle` 三角不等式 + `def.norm` 范数 + `def.complete` 完备 + `prop.integrable-examples` 哪些函数可积 + `prop.integral-linear` 积分的线性与区间可加 + `prop.integral-order` 积分的保序与估计 → `ex.continuous-integral-norm` 连续函数的积分范数

**上确界范数。** 由 Heine–Borel 定理，闭区间 $[0,1]$ 是紧空间。实数在通常距离下完备，因此可将连续函数空间的完备性定理（`thm.ck-complete`）用于 $K=[0,1]$ 和 $E=\mathbb R$。于是配上确界范数的 $V$ 是 Banach 空间。

> 续见 proofs/imp.continuous-integral-norm.2.md
