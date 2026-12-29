# 有限不交球族的弱型估计
`imp.maximal-theorem` · 推出 · strong 边 · 根 `../`

`prop.maximal-lsc` 极大函数的下半连续性 + `def.maximal-function` 极大函数 + `lem.covering` 覆盖引理 + `thm.termwise-integration` 逐项积分 + `prop.nonnegative-integral-order` 非负积分的单调性与零集不变性 + `prop.measure-basic` 测度的基本性质 → `thm.maximal-theorem` 极大定理

**用球覆盖。** 若 $m(E_\alpha)=0$，结论成立。否则任取有限实数 $0<c<m(E_\alpha)$。对每个 $x\in E_\alpha$，至少有一个 $r_x>0$ 满足
$$\int_{B(x,r_x)}|f(y)|\,\mathrm dy>\alpha\,m(B(x,r_x)).$$
这些球的并包含 $E_\alpha$，测度也大于 $c$。覆盖引理给出其中有限多个两两不交的球 $B_1,\ldots,B_k$，使 $\sum_{j=1}^k m(B_j)>3^{-n}c$。

> 续见 proofs/imp.maximal-theorem.3.md
