# 用横截面降秩证明 Frobenius 定理
`imp.mf2-frobenius-flat` · 推出 · strong 边 · 根 `../`

`def.involutive-distribution` 对合分布 + `prop.distribution-local-frame` 切分布的局部标架判据 + `thm.flow-local` 局部流 + `lem.linear-ode-system` 连续系数线性方程组的整体解 + `def.lie-bracket` Lie 括号 + `lem.flat-distribution-leaves` 从平坦坐标拼出极大积分叶 + `lem.integral-manifold-involutive` 积分流形上的括号 + `thm.inverse-function` 逆映射定理 + `prop.involutive-frame` 对合性的局部标架判据 + `prop.bundle-section-frame` 整体标架判据 → `thm.frobenius` Frobenius 定理

**第二步：换成没有 $\partial_{1}$ 分量的生成元。** 设标架中其余的场为 $Y_{2},\ldots,Y_{k}$。把每个 $Y_{i}$ 换成

$$\tilde Y_{i} := Y_{i} - \bigl\langle \mathrm{d}y^{1},\ Y_{i}\bigr\rangle\,\partial_{1}\qquad (i = 2,\ldots,k),$$

> 续见 proofs/imp.mf2-frobenius-flat.5.md
