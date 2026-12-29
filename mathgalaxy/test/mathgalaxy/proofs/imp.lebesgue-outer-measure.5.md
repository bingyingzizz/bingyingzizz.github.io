# 比较开区间与半开区间的覆盖，再用 Borel 集从外部逼近
`imp.lebesgue-outer-measure` · 推出 · strong 边 · 根 `../`

`def.lebesgue-outer-measure` Lebesgue 外测度 + `prop.outer-measure-induced` 可数覆盖诱导的外测度 + `prop.ls-premeasure` 半开区间增量给出的预测度 + `prop.caratheodory-extension` Carathéodory 扩张定理 + `prop.borel-half-open` 实轴的半开区间生成 Borel 族 + `thm.ls-exists` 分布函数与 Borel 测度的对应 + `def.lebesgue-stieltjes` Lebesgue–Stieltjes 测度 + `prop.measure-basic` 测度的基本性质 + `thm.completion` 测度完备化定理 → `prop.lebesgue-outer-measure` Lebesgue 外测度与 Lebesgue 测度

**完备化含于可测集族。** 记 $\mathcal M^*$ 为全体 $m^*$-可测集。由扩张定理，$m^*|_{\mathcal M^*}$ 是扩张 $m$ 的完备测度。再由 `thm.completion` 的第 4 条，$\mathcal L\subseteq\mathcal M^*$ 且 $m^*|_{\mathcal L}=\bar m$。

> 续见 proofs/imp.lebesgue-outer-measure.6.md
