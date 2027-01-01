# 由 Cartan 公式及 Poincaré 引理判定
`imp.symplectic-vector-field-criterion` · 推出 · strong 边 · 根 `../`

`def.symplectic-manifold` 辛流形 + `prop.flow-lie-derivative` 沿流拉回的时间导数 + `thm.cartan-formula` Cartan 公式 + `lem.poincare-lemma` Poincaré 引理 + `def.exact-form` 恰当形式 + `def.hamiltonian-vector-field` Hamilton 向量场 → `prop.symplectic-vector-field-criterion` 辛向量场的局部与全局 Hamilton 判据

设 $X$ 的局部流为 $\varphi_t$。由 `prop.flow-lie-derivative`，局部流保持辛形式等价于 $\mathcal L_X\omega=0$。由闭性和 Cartan 公式，Lie 导数为零又等价于 $\mathrm d(\iota_X\omega)=0$。反过来，闭一形式在小坐标球上由 Poincaré 引理有原函数，整体原函数存在的条件正是恰当性。
