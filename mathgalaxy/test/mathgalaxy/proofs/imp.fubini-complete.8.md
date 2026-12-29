# 以积可测代表替换原函数，用零集截口控制例外点
`imp.fubini-complete` · 推出 · strong 边 · 根 `../`

`thm.tonelli` Tonelli 定理 + `thm.fubini-tonelli` Fubini 定理 + `thm.product-measure-sections` 乘积测度由截口给出 + `prop.section-measurable` 截口可测 + `prop.integral-zero-iff` 积分为零 ⟺ 几乎处处为零 + `thm.completion` 测度完备化定理 + `prop.completion-measurable-function` 完备化后可改在零集上 + `prop.complete-measurable` 完备性 ⟺ 不破坏可测性 + `prop.nonnegative-integral-order` 非负积分的单调性与零集不变性 + `def.integral-complex` 复函数的积分 + `thm.simple-approximation` 简单函数逼近 + `thm.mct` 单调收敛定理 + `def.integral-real` 扩充实值函数的积分 → `thm.fubini-complete` 完备化上的 Fubini–Tonelli 定理

改值都保持可测性且不改变积分。故按陈述补零后的 $G$ 可测，与 $g$ 的相应内积分几乎处处相等，外积分也相等。对 $H$ 用 $W$ 同理。两次外积分都等于 $\int g\,dm=\int f\,d\lambda$。
