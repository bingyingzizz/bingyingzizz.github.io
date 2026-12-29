# 局部光滑延拓、Leibniz 律与坐标微分
`imp.tangent-space-boundary-coordinates` · 推出 · strong 边 · 根 `../`

`def.tangent-space-with-boundary` 切空间（含边界点） + `def.boundary-manifold` 带边流形 + `thm.ftc-riemann-part2` Newton–Leibniz 公式 + `thm.differentiate-under-integral` 交换极限/导数与积分 + `thm.chain-rule-multi` 多元链式法则 + `prop.tangent-space-coordinates` 切空间的坐标基与导子刻画 → `prop.tangent-space-boundary-coordinates` 带边切空间的坐标刻画

**换卡。** 对函数芽使用坐标微分的表达式。若 $h=\psi\circ\varphi^{-1}$，取其局部光滑延拓，取另一图卡中的函数延拓后复合，在原半空间相对开域上确实得到原函数。同一函数的一阶延拓独立性和 `thm.chain-rule-multi` 给出坐标列向量经 $dh_a$ 变换。逆换卡同理，故变换可逆。

> 续见 proofs/imp.tangent-space-boundary-coordinates.5.md
