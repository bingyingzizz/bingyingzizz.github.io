# 由有限仿射覆盖计算相对推前并构造右伴随
`imp.f-shriek` · 推出 · strong 边 · 根 `../`

`prop.open-immersion-shriek` adic 开浸入的紧支撑推前 + `prop.adic-localization-base-change` 有理开集的导出局部化与基变换 + `thm.adic-gluing` 导出范畴的粘合 + `thm.analytic-modules` 解析环上的完备模与完备复形 + `prop.analytic-base-change` 解析环的标量延拓 + `thm.right-adjoint-preserves-limits` 伴随保极限与余极限 + `def.discrete-adic-rational-open` 离散有理开集 → `thm.f-shriek-existence` 紧支撑推前的存在性

先设 $Y=\operatorname{Spec}R$。取 $X$ 的有限仿射覆盖 $U_i$。由分离性，两仿射开集的交是它们在 $Y$ 上纤维积的闭子概形，归纳得各非空指标交 $U_I=\operatorname{Spec}A_I$ 都是仿射的。对相对图上的对象 $N$，记 $N_I$ 为相应限制，$F_I$ 为从 $D((A_I,R)_\blacksquare)$ 到 $D(R_\blacksquare)$ 的遗忘函子。则


> 续见 proofs/imp.f-shriek.4.md
