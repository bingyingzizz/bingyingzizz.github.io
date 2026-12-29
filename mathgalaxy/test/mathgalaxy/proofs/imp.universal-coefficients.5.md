# 两条张量后的正合列比较核与像
`imp.universal-coefficients` · 推出 · strong 边 · 根 `../`

`def.cochain-complex` 上链复形 + `def.cohomology` 同调 + `def.pid` 主理想整环 + `def.tor` 挠积 + `thm.pid-free-submodule` 主理想整环上自由模的子模自由 + `ax.choice` 选择公理 + `prop.tensor-right-exact` 张量函子右正合 + `prop.tor-welldefined` 挠积的良定义性 + `prop.tensor-preserves-direct-sums` 张量积保持直和 → `thm.universal-coefficients` 万有系数定理

**第三步：认出 $\otimes$ 与 $\operatorname{Tor}$。** 第二条短正合列是 $H_{n}(C)$ 的长度 $\le1$ 的自由消解（$B_{n}$、$Z_{n}$ 自由），由 `prop.tensor-right-exact` 和 `def.tor`，$H_{n}(C)\otimes A = \operatorname{coker}(i_{n}\otimes1)$、$\operatorname{Tor}_{1}^{R}(H_{n}(C),A) = \ker(i_{n}\otimes1)$。代入第二步：
$$H_{n}(C\otimes A) \cong \bigl(H_{n}(C)\otimes A\bigr)\oplus\operatorname{Tor}_{1}^{R}\bigl(H_{n-1}(C),A\bigr).$$

> 续见 proofs/imp.universal-coefficients.6.md
