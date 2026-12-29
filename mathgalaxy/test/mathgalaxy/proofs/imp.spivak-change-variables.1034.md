# 逐坐标换元，再用两组单位分解的乘积比较积分
`imp.spivak-change-variables` · 推出 · strong 边 · 根 `../`

`def.integral-form` 形式的积分 + `def.orientable-manifold` 可定向流形 + `thm.smooth-partition-unity` 光滑单位分解 + `prop.pullback-form-manifold` 拉回的光滑性与运算律 + `def.determinant` 行列式 + `thm.det-multiplicative` 行列式的乘性 + `prop.det-invertible` 行列式非零与可逆性 + `thm.rank-row-col` 行秩 = 列秩 + `thm.chain-rule-multi` 多元链式法则 + `thm.inverse-function` 逆映射定理 + `thm.tonelli` Tonelli 定理 + `thm.mct` 单调收敛定理 + `prop.second-countable-consequences` 第二可数空间的可分性与 Lindelöf 性 + `prop.integration-substitution` 换元积分 + `prop.riemann-implies-lebesgue` Riemann 可积蕴含 Lebesgue 可积 → `thm.change-of-variables-manifold` 流形上的换元公式

$$\int_U(F\circ g)\det Dg\,\mathrm dx=\varepsilon\int_U(F\circ g)|\det Dg|\,\mathrm dx=\varepsilon\int_V F\,\mathrm dy.$$

> 续见 proofs/imp.spivak-change-variables.1035.md
