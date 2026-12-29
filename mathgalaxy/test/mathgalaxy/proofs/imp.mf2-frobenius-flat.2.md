# 用横截面降秩证明 Frobenius 定理
`imp.mf2-frobenius-flat` · 推出 · strong 边 · 根 `../`

`def.involutive-distribution` 对合分布 + `prop.distribution-local-frame` 切分布的局部标架判据 + `thm.flow-local` 局部流 + `lem.linear-ode-system` 连续系数线性方程组的整体解 + `def.lie-bracket` Lie 括号 + `lem.flat-distribution-leaves` 从平坦坐标拼出极大积分叶 + `lem.integral-manifold-involutive` 积分流形上的括号 + `thm.inverse-function` 逆映射定理 + `prop.involutive-frame` 对合性的局部标架判据 + `prop.bundle-section-frame` 整体标架判据 → `thm.frobenius` Frobenius 定理

**第一步：把第一个生成元拉直。** 由 `prop.distribution-local-frame` 取 $p$ 附近的局部标架，其中第一个场记为 $X_{1}$，它处处非零。用 `thm.flow-local` 的局部流 $\varphi_{t}$：取过 $p$ 的横截超曲面 $H$（$\dim H = n-1$，与 $X_{1}(p)$ 横截），则

$$\Psi(t, q) := \varphi_{t}(q)\qquad (q \in H,\ |t| < \varepsilon)$$

> 续见 proofs/imp.mf2-frobenius-flat.3.md
