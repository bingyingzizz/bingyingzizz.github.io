# 把投影后的零伦提升为原闭道路的零伦
`imp.covering-pi1-injective` · 推出 · strong 边 · 根 `../`

`lem.group-hom-injective` 群同态的单射判据 + `thm.lifting` 同伦提升定理 + `thm.covering-path-lifting` 道路提升定理 + `prop.induced-homomorphism` 诱导同态 + `def.covering-space` 覆叠空间 → `prop.covering-pi1-injective` 覆叠诱导基本群单射

若闭道路 $\lambda$ 在 $E$ 中以 $e_0$ 为基点，且其投影在 $B$ 中道路同伦于常值道路，令 $F$ 为该固定端点同伦，由 `thm.lifting` 取从 $(0,0)$ 的 $e_0$ 出发的提升。底边与 $\lambda$ 一致，顶边与常值道路一致，因为 `thm.covering-path-lifting` 保证同起点的道路提升唯一；两侧边固定在 $e_0$。因此该提升把 $\lambda$ 固定端点缩为常值道路。故诱导同态 $p_*$ 的核平凡，由群同态的单射判据知 $p_*$ 是单射。

> 任意基点覆叠均适用，核只能含单位元。
