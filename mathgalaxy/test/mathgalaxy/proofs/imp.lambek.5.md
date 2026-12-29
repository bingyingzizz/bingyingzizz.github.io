# 由右正合与自由模坐标归纳证明有限生成右理想判据
`imp.lambek` · 推出 · strong 边 · 根 `../`

`prop.tensor-right-exact` 张量函子右正合 + `prop.tensor-bifunctor` 张量积的双函子性与逐变量加法性 + `prop.tensor-unit` 张量积的左右单位同构 + `def.tor` 挠积 + `def.flat-module` 平坦模 + `def.free-module` 自由模 + `thm.mod-enough-projectives` 足够多投射对象 → `thm.lambek` 只需有限生成理想

**任意单射。** 给定 $A\subseteq B$，按`thm.mod-enough-projectives`对反环取自由满射 $P\to B$，核为 $K$，$A$ 的原像为 $L$。若 $z\in T(A)$ 在 $T(B)$ 中为零，由右正合提升到 $w\in T(L)$，则 $w$ 在 $T(P)$ 中的像来自 $T(K)$。由 $T(L)\to T(P)$ 单知 $w$ 本身来自 $T(K)$，故 $z=0$，从而 $M$ 平坦。

> 续见 proofs/imp.lambek.6.md
