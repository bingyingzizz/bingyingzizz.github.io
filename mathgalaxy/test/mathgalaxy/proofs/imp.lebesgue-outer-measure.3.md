# 比较开区间与半开区间的覆盖，再用 Borel 集从外部逼近
`imp.lebesgue-outer-measure` · 推出 · strong 边 · 根 `../`

`def.lebesgue-outer-measure` Lebesgue 外测度 + `prop.outer-measure-induced` 可数覆盖诱导的外测度 + `prop.ls-premeasure` 半开区间增量给出的预测度 + `prop.caratheodory-extension` Carathéodory 扩张定理 + `prop.borel-half-open` 实轴的半开区间生成 Borel 族 + `thm.ls-exists` 分布函数与 Borel 测度的对应 + `def.lebesgue-stieltjes` Lebesgue–Stieltjes 测度 + `prop.measure-basic` 测度的基本性质 + `thm.completion` 测度完备化定理 → `prop.lebesgue-outer-measure` Lebesgue 外测度与 Lebesgue 测度

**前两条。** 由扩张定理，$m^*$ 在 $\mathfrak A$ 上等于 $\mu_0$，特别地 $m^*((a,b])=b-a$。同一定理说明 $\sigma(\mathfrak A)$ 的成员都是 $m^*$-可测集，且 $m^*$ 在其上是测度。由 `prop.borel-half-open`，$\sigma(\mathfrak A)=\mathfrak B_{\mathbb R}$。这个 Borel 测度在 $(a,b]$ 上的值为 $b-a$，因而局部有限。由 `thm.ls-exists` 中的唯

> 续见 proofs/imp.lebesgue-outer-measure.4.md
