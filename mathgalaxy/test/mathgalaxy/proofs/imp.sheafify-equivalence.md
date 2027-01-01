# 由层化的正合性与余极限保持
`imp.sheafify-equivalence` · 推出 · strong 边 · 根 `../`

`thm.sheafification` 层化 + `def.effective-equivalence` 有效等价关系 + `def.equalizer` 等化子 / 余等化子 + `prop.cech-properties` Čech 函子的性质 + `thm.right-adjoint-preserves-limits` 伴随保极限与余极限 + `prop.filtered-exact` 滤过余极限正合 + `def.fibered-product` 纤维积 / 纤维余积 → `prop.sheafify-equivalence` 层化与等价关系交换

层化由两次 plus 构造得到。每次 plus 在对象 $U$ 的取值是 $\varinjlim_{R\in J(U)}\operatorname{Hom}(R,-)$，其中按反包含的覆盖筛构成滤过范畴。每个 Hom 保极限，而集合的滤过余极限与有限极限交换，所以 plus 保有限极限（`prop.cech-properties`）；层化亦然。再用 `thm.right-adjoint-preserves-limits` 的对偶结论，层化保余极限（值域是层范畴）。

> 续见 proofs/imp.sheafify-equivalence.2.md
