# 测地变分与法坐标下的度量展开
`imp.gauss-lemma` · 推出 · strong 边 · 根 `../`

`def.exponential-map` 指数映射 + `prop.geodesic-existence` 测地线的局部存在唯一性 + `prop.levi-civita-christoffel-formula` Levi-Civita 联络的 Christoffel 公式 + `lem.normal-coord-euclidean` 法坐标的欧氏性 → `lem.gauss-lemma` Gauss 引理

考虑 $f(t,s)=\exp_p(t(v+sw))$，其中 $0\le t\le1$，$s$ 充分小。记 $T=\partial_t f$，$J=\partial_s f$。由测地线的初速度缩放公式（`prop.geodesic-existence`），各条 $t$ 曲线均为初速度 $v+sw$ 的测地线，速率恒为 $\|v+sw\|$。由 `prop.levi-civita-christoffel-formula` 的公式，$\Gamma^k_{ij}=\Gamma^k_{ji}$，故 $\nabla_tJ=\nabla_sT$（坐标的混合偏导也相等）。又 $\partial_k g_{ij}=\Gamma^\ell_{ki}g_{\ell j}+\Gamma^\ell_{kj}g_{i\ell}$，所以内积求导满足乘积法则。结合 $\nabla_t T=0$，有
$$\partial_t\langle T,J\rangle=\langle T,\nabla_tJ\rangle=\langle T,\nabla_sT\rangle=\tfrac12\partial_s\|v+sw\|^2.$$
取 

> 续见 proofs/imp.gauss-lemma.4.md
