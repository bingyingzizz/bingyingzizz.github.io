# 正负变差分解、单调类唯一性与全变差控制
`imp.borel-nbv` · 推出 · strong 边 · 根 `../`

`lem.nbv-variation` 全变差的规范有界变差性质 + `thm.bv-jordan` 有界变差函数的 Jordan 分解 + `lem.variation-monotone` T_F ± F 递增 + `thm.jordan-decomposition` Jordan 分解定理 + `thm.ls-exists` 分布函数与 Borel 测度的对应 + `cor.algebra-monotone-class` 集合代数生成的单调类 + `prop.total-variation-basics` 全变差的基本性质 + `prop.variation-additive` 全变差的区间可加性 + `prop.measure-basic` 测度的基本性质 + `prop.borel-half-open` 实轴的半开区间生成 Borel 族 + `def.bounded-variation` 有界变差函数 + `def.measure-total-variation` 测度的全变差 → `thm.borel-measure-nbv` 测度与规范有界变差函数的一一对应

反过来，对 $F$ 的实部和虚部各记作 $u$，取有界变差函数的 Jordan 分解项 $(T_u\pm u)/2$。由 `lem.variation-monotone`，两项递增。它们有界，且由 `lem.nbv-variation` 得右连续和负无穷处的零极限。由 Lebesgue–Stieltjes 

> 续见 proofs/imp.borel-nbv.3.md
