# 两条张量后的正合列比较核与像
`imp.universal-coefficients` · 推出 · strong 边 · 根 `../`

`def.cochain-complex` 上链复形 + `def.cohomology` 同调 + `def.pid` 主理想整环 + `def.tor` 挠积 + `thm.pid-free-submodule` 主理想整环上自由模的子模自由 + `ax.choice` 选择公理 + `prop.tensor-right-exact` 张量函子右正合 + `prop.tor-welldefined` 挠积的良定义性 + `prop.tensor-preserves-direct-sums` 张量积保持直和 → `thm.universal-coefficients` 万有系数定理

**第二步：张量 $A$。** 由 `prop.tensor-preserves-direct-sums`，张量积保直和，故 $C\otimes A = \bigoplus_{m}\bigl(B_{m}\otimes A\xrightarrow{\,i_{m}\otimes1\,}Z_{m}\otimes A\bigr)$。第 $m$ 个两项复形只在次数 $m+1$ 有同调 $\ker(i_{m}\otimes1)$，只在次数 $m$ 有同调 $\operatorname{coker}(i_{m}\otimes1)$。所以
$$H_{n}(C\otimes A) \cong \operatorname{coker}(i_{n}\otimes1)\ \oplus\ \ker(i_{n-1}\otimes1).$$

> 续见 proofs/imp.universal-coefficients.5.md
