# 利用常反对称矩阵与对称 Hessian 消项
`imp.poisson-laws` · 推出 · strong 边 · 根 `../`

`prop.hamilton-flow` Hamilton 方程与 Liouville 定理 + `def.poisson-bracket` Poisson 括号 + `thm.mixed-partials` 混合偏导相等 + `thm.darboux` Darboux 定理 → `prop.poisson-laws` Poisson 括号的运算律

在任一点附近取 Darboux 坐标，代入 Hamilton 方程即得坐标表示。坐标按 $(q_1,\ldots,q_n,p_1,\ldots,p_n)$ 排列，写为 $\{f,g\}=f_i J^{ij}g_j$，其中下标表示偏导，重复指标求和，$J^{ij}$ 是标准辛矩阵 $J_0$ 的 $(i,j)$ 元，为常数且 $J^{ji}=-J^{ij}$。双线性与反对称性立即成立，乘积求导给出 Leibniz 律。在 $\{f,\{g,h\}\}$ 的循环和中，含 $g$ 的二阶导数的项为 $f_i J^{ij}g_{kj}J^{kl}h_l+h_i J^{ij}f_k J^{kl}g_{lj}$。第二项交换哑指标的次序，将 $(i,j,k,l)$ 依次改名为 $(l,k,i,j)$。由 $J^{lk}=-J^{kl}$ 与混合偏导对称性，两项相消。另两组同理，故循环和为零。
