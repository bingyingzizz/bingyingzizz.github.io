# 由非负数幂次的次可加性积分
`imp.lp-p-triangle` · 推出 · strong 边 · 根 `../`

`def.lp-norm` L^p 空间与（拟）范数 + `def.quasi-norm` 拟范数与 p-Banach 空间 + `prop.real-power-laws` 实指数幂的良定义性与加法律 + `prop.measurable-closure` 可测函数的封闭性 + `prop.nonnegative-integral-order` 非负积分的单调性与零集不变性 + `prop.integral-zero-iff` 积分为零 ⟺ 几乎处处为零 + `def.integral-simple` 简单函数的积分 + `thm.simple-approximation` 简单函数逼近 + `thm.mct` 单调收敛定理 → `prop.lp-p-triangle` 小指数 Lᵖ 的 p 次三角不等式

列步骤得到：先按公共可测分割写出 `def.integral-simple` 的有限和，再用 `thm.simple-approximation` 取两项各自的逐点递增非负简单函数列，它们的和也逐点递增；对正标量倍乘亦如此（标量为零时直接为零）。最后由 `thm.mct` 取极限，故
$$\int|f+g|^p\,d\mu\le\int|f|^p\,d\mu+\int|g|^p\,d\mu.$$
右端有限，故和属于 $L^p$。标量乘法保持有限性，零集上的改变不影响运

> 续见 proofs/imp.lp-p-triangle.3.md
