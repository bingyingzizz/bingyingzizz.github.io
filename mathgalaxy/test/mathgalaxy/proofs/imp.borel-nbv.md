# 正负变差分解、单调类唯一性与全变差控制
`imp.borel-nbv` · 推出 · strong 边 · 根 `../`

`lem.nbv-variation` 全变差的规范有界变差性质 + `thm.bv-jordan` 有界变差函数的 Jordan 分解 + `lem.variation-monotone` T_F ± F 递增 + `thm.jordan-decomposition` Jordan 分解定理 + `thm.ls-exists` 分布函数与 Borel 测度的对应 + `cor.algebra-monotone-class` 集合代数生成的单调类 + `prop.total-variation-basics` 全变差的基本性质 + `prop.variation-additive` 全变差的区间可加性 + `prop.measure-basic` 测度的基本性质 + `prop.borel-half-open` 实轴的半开区间生成 Borel 族 + `def.bounded-variation` 有界变差函数 + `def.measure-total-variation` 测度的全变差 → `thm.borel-measure-nbv` 测度与规范有界变差函数的一一对应

**相互构造。** 将复测度的实、虚部分别作符号测度的 Jordan 分解，所得四个正测度均有限。每个正测度的分布函数有界递增，按测度上下连续性，它右连续且在负无穷处极限为零。线性组合即得 $F\in NBV$。

> 续见 proofs/imp.borel-nbv.2.md
