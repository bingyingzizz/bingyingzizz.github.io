# Jacobi 行列式同号 $\iff$ 处处非零的最高次形式
`imp.mf-volume-form-orientation` · 推出 · strong 边 · 根 `../`

`prop.connected-image-closure` 连通的像与闭包 + `def.orientable-manifold` 可定向流形 + `def.volume-form` 体积形式 + `def.form-on-manifold` 微分形式 + `thm.smooth-partition-unity` 光滑单位分解 → `prop.volume-form-orientation` 体积与定向

取覆盖 $M$ 的卡族，并把每张卡限制到它的连通分支（连通分支是开集，限制仍是卡；取坐标球即可），使每个 $U_{\alpha}$ **连通**。在 $U_{\alpha}$ 上 $\omega\big|_{U_{\alpha}} = f_{\alpha}\,\mathrm{d}x^{1}\wedge\cdots\wedge\mathrm{d}x^{n}$，$f_{\alpha}$ 连续、处处非零，所以在连通的 $U_{\alpha}$ 上恒正或恒负（由 `prop.connected-image-closure`，其像是避开零的连通集）。

> 续见 proofs/imp.mf-volume-form-orientation.4.md
