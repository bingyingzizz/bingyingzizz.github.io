# 用横截面降秩证明 Frobenius 定理
`imp.mf2-frobenius-flat` · 推出 · strong 边 · 根 `../`

`def.involutive-distribution` 对合分布 + `prop.distribution-local-frame` 切分布的局部标架判据 + `thm.flow-local` 局部流 + `lem.linear-ode-system` 连续系数线性方程组的整体解 + `def.lie-bracket` Lie 括号 + `lem.flat-distribution-leaves` 从平坦坐标拼出极大积分叶 + `lem.integral-manifold-involutive` 积分流形上的括号 + `thm.inverse-function` 逆映射定理 + `prop.involutive-frame` 对合性的局部标架判据 + `prop.bundle-section-frame` 整体标架判据 → `thm.frobenius` Frobenius 定理

把 $(0,p)$ 的某邻域微分同胚地映到 $p$ 的某邻域。因为 $\mathrm d\Psi_{(0,p)}(s,v)=sX_1(p)+v$ 是同构，可用 `thm.inverse-function`，局部逆也光滑。于是可以取坐标 $y^{1} := t$、$y^{2},\ldots,y^{n}$ 为 $H$ 上的坐标。由构造 $\partial_{1} = X_{1}$，即 $X_{1}$ 已拉直。

> 续见 proofs/imp.mf2-frobenius-flat.4.md
