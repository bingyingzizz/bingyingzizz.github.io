# 由右正合与自由模坐标归纳证明有限生成右理想判据
`imp.lambek` · 推出 · strong 边 · 根 `../`

`prop.tensor-right-exact` 张量函子右正合 + `prop.tensor-bifunctor` 张量积的双函子性与逐变量加法性 + `prop.tensor-unit` 张量积的左右单位同构 + `def.tor` 挠积 + `def.flat-module` 平坦模 + `def.free-module` 自由模 + `thm.mod-enough-projectives` 足够多投射对象 → `thm.lambek` 只需有限生成理想

**自由模的子模。** 对 $n$ 归纳证明每个 $L\subseteq R^n$ 都有 $T(L)\to T(R^n)$ 单射。$n=1$ 已证。令 $I$ 为末坐标像，$K=L\cap R^{n-1}$。若 $z\in T(L)$ 在 $T(R^n)$ 中为零，它在 $T(I)$ 中的像由理想情形为零。对 $0\to K\to L\to I\to0$ 用`prop.tensor-right-exact`，得到原像 $y\in T(K)$。因 $R^{n-1}\hookrightarrow R^n$ 分裂，$y$ 在

> 续见 proofs/imp.lambek.4.md
