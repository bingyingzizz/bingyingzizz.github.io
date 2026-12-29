# 交换两个函数并相减消去梯度内积
`imp.green-second-identity` · 推出 · strong 边 · 根 `../`

`thm.green-first-identity` Green 第一公式 + `def.riemannian-metric` Riemann 度量 → `thm.green-second-identity` Green 第二公式

对 $(u,v)$ 和 $(v,u)$ 分别应用 Green 第一公式。两式使用相同的诱导定向与外单位法向量。用前式减去后式，黎曼度量的对称性给出 $g(\nabla_g u,\nabla_g v)=g(\nabla_g v,\nabla_g u)$，两个梯度内积项相消。体积分中留下 $u\Delta_g v-v\Delta_g u$，边界积分中留下 $u\,\partial_N v-v\,\partial_N u$，即得所求。
