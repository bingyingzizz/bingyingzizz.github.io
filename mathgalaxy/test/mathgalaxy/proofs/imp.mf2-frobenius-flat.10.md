# 用横截面降秩证明 Frobenius 定理
`imp.mf2-frobenius-flat` · 推出 · strong 边 · 根 `../`

`def.involutive-distribution` 对合分布 + `prop.distribution-local-frame` 切分布的局部标架判据 + `thm.flow-local` 局部流 + `lem.linear-ode-system` 连续系数线性方程组的整体解 + `def.lie-bracket` Lie 括号 + `lem.flat-distribution-leaves` 从平坦坐标拼出极大积分叶 + `lem.integral-manifold-involutive` 积分流形上的括号 + `thm.inverse-function` 逆映射定理 + `prop.involutive-frame` 对合性的局部标架判据 + `prop.bundle-section-frame` 整体标架判据 → `thm.frobenius` Frobenius 定理

由归纳假设，$H_{0}$ 上有坐标 $(z^{2},\ldots,z^{n})$ 使 $\mathcal{D}^{\prime}$ 由 $\partial_{z^{2}},\ldots,\partial_{z^{k}}$ 张成。

**第四步：沿 $\partial_{1}$ 平移坐标。** 把 $z^{2},\ldots,z^{n}$ 沿 $\partial_{1}$ 的流不变地延拓（即令 $z^{a}(\varphi_{t}(q)) := z^{a}(q)$ 对 $q \in H_{0}$），并令 $z^{1} := y^{1}$。

> 续见 proofs/imp.mf2-frobenius-flat.11.md
