# 左平移一个非零顶次交替形式
`imp.lieg-orientable` · 推出 · strong 边 · 根 `../`

`def.lie-group` Lie 群 + `prop.left-invariant-form-evaluation` 左不变形式的求值同构 + `prop.volume-form-orientation` 体积与定向 + `def.orientable-manifold` 可定向流形 → `prop.lie-group-orientable` Lie 群可定向

**处处非零。** $L_{g^{-1}}$ 是微分同胚且把 $g$ 送到 $e$，故 $\mathrm{d}(L_{g^{-1}})_{g} : T_{g}G \to T_{e}G$ 是线性同构。它诱导的拉回是一维空间之间的线性同构 $\bigwedge^{n}T_{e}^{\ast}G\to\bigwedge^{n}T_{g}^{\ast}G$，把非零元 $\alpha$ 送到非零元 $\omega_g$。

**给出定向。** 由 `prop.volume-form-orientation`，处处非零的 $n$-形式 $\omega$ 确定 $G$ 的一个定向。又 $L_h^*\omega=\omega$，故每个左平移都保持这个定向。∎

> 在单位元处选取非零顶次交替形式 $\to$ 左平移得到处处非零的顶次形式 $\to$ 由定向判据得到可定向性。这个构造无需紧性、连通性或黎曼度量。
