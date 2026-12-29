# 由有限仿射覆盖计算相对推前并构造右伴随
`imp.f-shriek` · 推出 · strong 边 · 根 `../`

`prop.open-immersion-shriek` adic 开浸入的紧支撑推前 + `prop.adic-localization-base-change` 有理开集的导出局部化与基变换 + `thm.adic-gluing` 导出范畴的粘合 + `thm.analytic-modules` 解析环上的完备模与完备复形 + `prop.analytic-base-change` 解析环的标量延拓 + `thm.right-adjoint-preserves-limits` 伴随保极限与余极限 + `def.discrete-adic-rational-open` 离散有理开集 → `thm.f-shriek-existence` 紧支撑推前的存在性

$$g_*N\simeq\varprojlim_{\emptyset\ne I}F_I N_I.$$
沿 $I\subseteq J$ 的箭头由限制与遗忘的伴随单位给出。确实，从任意 $M$ 映入右边，因映射空间函子为右伴随而得各映射空间的极限，逐片伴随即得从 $(g^*M)_I$ 到 $N_I$ 的映射空间的极限。有限开覆盖的下降（逐次作二开集拉回）把它识别为从 $g^*M$ 到 $N$ 的映射空间

> 续见 proofs/imp.f-shriek.5.md
