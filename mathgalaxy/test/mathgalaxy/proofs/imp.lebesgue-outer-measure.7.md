# 比较开区间与半开区间的覆盖，再用 Borel 集从外部逼近
`imp.lebesgue-outer-measure` · 推出 · strong 边 · 根 `../`

`def.lebesgue-outer-measure` Lebesgue 外测度 + `prop.outer-measure-induced` 可数覆盖诱导的外测度 + `prop.ls-premeasure` 半开区间增量给出的预测度 + `prop.caratheodory-extension` Carathéodory 扩张定理 + `prop.borel-half-open` 实轴的半开区间生成 Borel 族 + `thm.ls-exists` 分布函数与 Borel 测度的对应 + `def.lebesgue-stieltjes` Lebesgue–Stieltjes 测度 + `prop.measure-basic` 测度的基本性质 + `thm.completion` 测度完备化定理 → `prop.lebesgue-outer-measure` Lebesgue 外测度与 Lebesgue 测度

**可测集属于完备化。** 先设 $A\in\mathcal M^*$ 且 $m^*(A)<\infty$，取上述 $G$。因为 $A$ 可测且 $m^*(A)$ 有限，由可加性 $m^*(G\setminus A)=m(G)-m^*(A)=0$。对 $G\setminus A$ 再作外部逼近，得到包含它的 Borel 集 $N$，且 $m(N)=0$。于是 $G\setminus N\subseteq A$，并有
$$A=(G\setminus N)\cup(A\cap N).$$
第一块是 Borel 集，第二块含于 Bor

> 续见 proofs/imp.lebesgue-outer-measure.8.md
