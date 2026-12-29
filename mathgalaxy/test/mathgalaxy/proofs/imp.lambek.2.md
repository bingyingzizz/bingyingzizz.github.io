# 由右正合与自由模坐标归纳证明有限生成右理想判据
`imp.lambek` · 推出 · strong 边 · 根 `../`

`prop.tensor-right-exact` 张量函子右正合 + `prop.tensor-bifunctor` 张量积的双函子性与逐变量加法性 + `prop.tensor-unit` 张量积的左右单位同构 + `def.tor` 挠积 + `def.flat-module` 平坦模 + `def.free-module` 自由模 + `thm.mod-enough-projectives` 足够多投射对象 → `thm.lambek` 只需有限生成理想

理想，$\sum a_i\otimes m_i\in T(I)$ 在 $T(R)$ 中为零，则该和在有限生成右理想 $\sum a_iR$ 的张量积中已为零，因此在 $T(I)$ 中也为零。

> 续见 proofs/imp.lambek.3.md
