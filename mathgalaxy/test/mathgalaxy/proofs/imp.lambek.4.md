# 由右正合与自由模坐标归纳证明有限生成右理想判据
`imp.lambek` · 推出 · strong 边 · 根 `../`

`prop.tensor-right-exact` 张量函子右正合 + `prop.tensor-bifunctor` 张量积的双函子性与逐变量加法性 + `prop.tensor-unit` 张量积的左右单位同构 + `def.tor` 挠积 + `def.flat-module` 平坦模 + `def.free-module` 自由模 + `thm.mod-enough-projectives` 足够多投射对象 → `thm.lambek` 只需有限生成理想

 $T(R^{n-1})$ 中也为零，归纳得 $y=0$。按模范畴的约定把右模看成反环上的左模。对任意自由模 $P$ 固定一组右基，一个张量只涉及有限个向量，其支集落在有限秩坐标直和项 $P_0$ 内。用 $L\cap P_0\subseteq P_0$ 的结论和分裂含入即得 $T(L)\to T(P)$ 单。

> 续见 proofs/imp.lambek.5.md
