# 比较开区间与半开区间的覆盖，再用 Borel 集从外部逼近
`imp.lebesgue-outer-measure` · 推出 · strong 边 · 根 `../`

`def.lebesgue-outer-measure` Lebesgue 外测度 + `prop.outer-measure-induced` 可数覆盖诱导的外测度 + `prop.ls-premeasure` 半开区间增量给出的预测度 + `prop.caratheodory-extension` Carathéodory 扩张定理 + `prop.borel-half-open` 实轴的半开区间生成 Borel 族 + `thm.ls-exists` 分布函数与 Borel 测度的对应 + `def.lebesgue-stieltjes` Lebesgue–Stieltjes 测度 + `prop.measure-basic` 测度的基本性质 + `thm.completion` 测度完备化定理 → `prop.lebesgue-outer-measure` Lebesgue 外测度与 Lebesgue 测度

**从外部逼近。** 设 $m^*(A)<\infty$。对每个 $k\ge1$，取覆盖 $A$ 的开区间列，使总长度小于 $m^*(A)+1/k$，记其并为 $U_k$。令 $G=\bigcap_kU_k$，则 $G$ 是包含 $A$ 的 Borel 集。由次可加性，$m(G)\le m(U_k)<m^*(A)+1/k$ 对每个 $k$ 成立，再由单调性得 $m(G)=m^*(A)$。

> 续见 proofs/imp.lebesgue-outer-measure.7.md
