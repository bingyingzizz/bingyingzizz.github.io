# 按二进区间分层取简单函数
`imp.simple-approximation` · 推出 · strong 边 · 根 `../`

`def.simple-function` 简单函数 + `def.pointwise-convergence` 逐点收敛 + `def.uniform-convergence` 一致收敛 + `def.measurable-function` 可测函数 + `prop.measurable-product-and-realimag` 积空间与实虚部 + `prop.measurable-closure` 可测函数的封闭性 → `thm.simple-approximation` 简单函数逼近

列，再把实部虚部、正部负部线性组合起来；每点处同一实分量的正部、负部至少有一个为零，相应逼近也恒为零。因此实部、虚部各自的绝对值都单调不减，模也单调不减。由于每一步都满足 $|\varphi_{n}| \le |f|$、逐点收敛，结论成立。∎
