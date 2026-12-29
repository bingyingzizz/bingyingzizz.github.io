# 有限不交球族的弱型估计
`imp.maximal-theorem` · 推出 · strong 边 · 根 `../`

`prop.maximal-lsc` 极大函数的下半连续性 + `def.maximal-function` 极大函数 + `lem.covering` 覆盖引理 + `thm.termwise-integration` 逐项积分 + `prop.nonnegative-integral-order` 非负积分的单调性与零集不变性 + `prop.measure-basic` 测度的基本性质 → `thm.maximal-theorem` 极大定理

**上水平集可测。** 固定 $\alpha>0$。由 `prop.maximal-lsc`，
$$E_\alpha=\{x:Hf(x)>\alpha\}=\bigcup_{r>0}\{x:A_r|f|(x)>\alpha\}.$$
这里右边是开集（已由极大函数下半连续性得到），故允许不可数并且上水平集可测。

> 续见 proofs/imp.maximal-theorem.2.md
