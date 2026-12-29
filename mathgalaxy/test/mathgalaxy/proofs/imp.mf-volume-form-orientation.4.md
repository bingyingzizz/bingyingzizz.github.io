# Jacobi 行列式同号 $\iff$ 处处非零的最高次形式
`imp.mf-volume-form-orientation` · 推出 · strong 边 · 根 `../`

`prop.connected-image-closure` 连通的像与闭包 + `def.orientable-manifold` 可定向流形 + `def.volume-form` 体积形式 + `def.form-on-manifold` 微分形式 + `thm.smooth-partition-unity` 光滑单位分解 → `prop.volume-form-orientation` 体积与定向

把 $f_{\alpha} < 0$ 的那些卡换成 $(U_{\alpha}, \sigma \circ \varphi_{\alpha})$，其中 $\sigma$ 在 $n\ge 2$ 时交换前两个坐标、在 $n = 1$ 时取 $x\mapsto -x$ —— 两者都把 $\mathrm{d}x^{1}\wedge\cdots\wedge\mathrm{d}x^{n}$ 变号。

这族卡仍覆盖 $M$、仍两两相容（只差一个固定微分同胚），而新坐标系下系数全为正。

用带图卡指标的微分符号表示各卡的坐标体积形式。于是任意两张卡的转移映射满足

$$\omega = f_{\alpha}\,\mathrm{d}x^{\alpha} = f_{\beta}\,\mathrm{d}y^{\beta} = f_{\beta}\,\det\Bigl(\frac{\partial y}{\partial x}\Bigr)\,\mathrm{d}x^{\alpha},\qquad f_{\alpha}, f_{\beta} > 0 ,$$

> 续见 proofs/imp.mf-volume-form-orientation.5.md
