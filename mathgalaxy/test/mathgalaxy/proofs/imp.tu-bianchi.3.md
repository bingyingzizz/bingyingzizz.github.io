# 协变导数的交换子满足 Jacobi 恒等式，再缩并两次
`imp.tu-bianchi` · 推出 · strong 边 · 根 `../`

`def.curvature-tensor` Riemann 曲率张量 + `prop.curvature-tensor-symmetries` 曲率张量的对称性 + `def.ricci-curvature` Ricci 曲率 + `def.affine-connection` 仿射联络 → `thm.bianchi-identity` Bianchi 恒等式

由 $\nabla g=0$，可在协变导数内降指标和缩并。于是
$$\nabla_a R_{bcde}+\nabla_b R_{cade}+\nabla_c R_{abde}=0.$$
乘 $g^{ae}$ 求和，第二项用前两指标反称，得到
$$\nabla^a R_{bcda}-\nabla_b\operatorname{Ric}_{cd}+\nabla_c\operatorname{Ric}_{bd}=0.$$
再乘 $g^{bd}$ 求和。后两指标反称给出 $g^{bd}R_{bcda}=-\operatorname{Ric}_{ca}$，故
$$-2\nabla^a\operatorname{Ric}_{ca}+\nabla_c S=0.$$
这里 Ricci 对称性也可由交换两对指标、再分别交换每对指标并重命名求和指标得到。用 $\nabla^a(Sg_{ac})=\nabla_c S$ 即得结论。∎
