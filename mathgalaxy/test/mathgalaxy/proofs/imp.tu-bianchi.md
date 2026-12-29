# 协变导数的交换子满足 Jacobi 恒等式，再缩并两次
`imp.tu-bianchi` · 推出 · strong 边 · 根 `../`

`def.curvature-tensor` Riemann 曲率张量 + `prop.curvature-tensor-symmetries` 曲率张量的对称性 + `def.ricci-curvature` Ricci 曲率 + `def.affine-connection` 仿射联络 → `thm.bianchi-identity` Bianchi 恒等式

第一式是曲率张量对称性中的循环恒等式。对第二式，任取一张坐标卡，记 $D_a=\nabla_{\partial_a}$。坐标向量场两两交换，故在向量场上 $[D_b,D_c]=R(\partial_b,\partial_c)$。算子复合满足结合律，三个嵌套交换子的循环和展开后每项正负各一次，故
$$0=\sum_{\mathrm{cyc}(a,b,c)}[D_a,[D_b,D_c]].$$
把每项作用到任意向量场 $W$，按协变导数定义有
$$\begin{aligned}
[D_a,[D_b,D_c]]W={}&(\nabla_{\partial_a}R)(\partial_b,\partial_c)W\\
&+R(D_a\partial_b,\partial_c)W+R(\partial_b,D_a\partial_c)W.
\end{aligned}$$
由于无挠，$D_a\partial_b=D_b\partial_a$，故循环和中 $R(D_a\partial_b,\partial_c)$ 与 $R(\partial_c,D_b\partial_a)$ 抵消，其余同理。余

> 续见 proofs/imp.tu-bianchi.2.md
