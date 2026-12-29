# 左平移一个非零顶次交替形式
`imp.lieg-orientable` · 推出 · strong 边 · 根 `../`

`def.lie-group` Lie 群 + `prop.left-invariant-form-evaluation` 左不变形式的求值同构 + `prop.volume-form-orientation` 体积与定向 + `def.orientable-manifold` 可定向流形 → `prop.lie-group-orientable` Lie 群可定向

若 $\dim G=0$，由 `def.orientable-manifold` 的零维约定，$G$ 可定向。

设 $n=\dim G\ge1$。$\bigwedge^{n}\mathfrak{g}^{\ast}$ 是一维空间，取其中任一非零元素 $\alpha$。由 `prop.left-invariant-form-evaluation`，$\omega_g=(\mathrm d(L_{g^{-1}})_g)^*\alpha$ 是光滑的左不变 $n$-形式。

> 续见 proofs/imp.lieg-orientable.2.md
