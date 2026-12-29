# 对函数与梯度的乘积应用散度定理
`imp.green-first-identity` · 推出 · strong 边 · 根 `../`

`prop.riemannian-gradient-well-defined` 黎曼梯度的存在唯一性与光滑性 + `prop.divergence-calculus` 散度的坐标式与乘积律 + `def.riemannian-gradient` 黎曼梯度 + `def.laplace-beltrami` Laplace–Beltrami 算子 + `thm.divergence-theorem` 散度定理 → `thm.green-first-identity` Green 第一公式

由 `prop.riemannian-gradient-well-defined`，$Y=\nabla_g v$ 及 $uY$ 都是光滑向量场。应用散度的乘积律和 Laplace–Beltrami 算子的定义，
$$\operatorname{div}_g(uY)=u\operatorname{div}_g Y+\mathrm du(Y)=u\Delta_gv+g(\nabla_gu,\nabla_gv).$$
最后一步用黎曼梯度的刻画。在边界上 $g(uY,N)=u\,\mathrm dv(N)=u\,\partial_Nv$。由于 $M$ 紧致、定向、光滑到边界，应用散度定理并将上述两式分别代入体积分及边界积分即得结论。零维时向量场为零、边界为空，等式同样成立。
