# 比较开区间与半开区间的覆盖，再用 Borel 集从外部逼近
`imp.lebesgue-outer-measure` · 推出 · strong 边 · 根 `../`

`def.lebesgue-outer-measure` Lebesgue 外测度 + `prop.outer-measure-induced` 可数覆盖诱导的外测度 + `prop.ls-premeasure` 半开区间增量给出的预测度 + `prop.caratheodory-extension` Carathéodory 扩张定理 + `prop.borel-half-open` 实轴的半开区间生成 Borel 族 + `thm.ls-exists` 分布函数与 Borel 测度的对应 + `def.lebesgue-stieltjes` Lebesgue–Stieltjes 测度 + `prop.measure-basic` 测度的基本性质 + `thm.completion` 测度完备化定理 → `prop.lebesgue-outer-measure` Lebesgue 外测度与 Lebesgue 测度

**换成半开区间的覆盖。** 在 `prop.ls-premeasure` 中取 $F(x)=x$，得到有界半开区间的有限不交并所成的集合环 $\mathfrak A$ 和预测度 $\mu_0$。设 $\mu^*$ 为由 $\mathfrak A$ 中可数覆盖诱导的外测度。环中每个集合可拆成有限个半开区间，总长度不变，故计算 $\mu^*$ 时只需用半开区间的覆盖。

> 续见 proofs/imp.lebesgue-outer-measure.2.md
