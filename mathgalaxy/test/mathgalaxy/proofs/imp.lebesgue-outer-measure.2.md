# 比较开区间与半开区间的覆盖，再用 Borel 集从外部逼近
`imp.lebesgue-outer-measure` · 推出 · strong 边 · 根 `../`

`def.lebesgue-outer-measure` Lebesgue 外测度 + `prop.outer-measure-induced` 可数覆盖诱导的外测度 + `prop.ls-premeasure` 半开区间增量给出的预测度 + `prop.caratheodory-extension` Carathéodory 扩张定理 + `prop.borel-half-open` 实轴的半开区间生成 Borel 族 + `thm.ls-exists` 分布函数与 Borel 测度的对应 + `def.lebesgue-stieltjes` Lebesgue–Stieltjes 测度 + `prop.measure-basic` 测度的基本性质 + `thm.completion` 测度完备化定理 → `prop.lebesgue-outer-measure` Lebesgue 外测度与 Lebesgue 测度

若开区间 $(a_j,b_j)$ 覆盖 $A$，则 $(a_j,b_j]$ 也覆盖 $A$，且总长度相同，故 $\mu^*(A)\le m^*(A)$。反过来，若半开区间 $(a_j,b_j]$ 覆盖 $A$，给定 $\varepsilon>0$，则开区间 $(a_j,b_j+2^{-j}\varepsilon)$ 覆盖 $A$，总长度至多增加 $\varepsilon$。令 $\varepsilon\to0$，得 $m^*(A)\le\mu^*(A)$。所以 $m^*=\mu^*$。

> 续见 proofs/imp.lebesgue-outer-measure.3.md
