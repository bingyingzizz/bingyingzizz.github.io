# 结构方程拆出 $k=3$ 项 $\implies$ Gauss 方程
`imp.dg-gauss` · 推出 · strong 边 · 根 `../`

`thm.structure-equations` 结构方程 + `lem.adapted-frame` 适配标架的余标架展开 + `lem.second-form-symmetric` 第二基本形式对称 + `prop.connection-antisymmetric` 联络形式反对称 + `def.weingarten-map` Weingarten 变换 + `def.first-fundamental-form` 第一基本形式 + `def.second-fundamental-form` 第二基本形式 + `def.christoffel-symbol` Christoffel 符号 + `def.curvature-tensor` Riemann 曲率张量 + `def.gauss-curvature` Gauss 曲率 → `thm.gauss-equation` Gauss 方程

**有限阶联络与无指标形式。** 在参数域记 $r_i=\partial_i r$、$g_{ij}=\langle r_i,r_j\rangle$、$h_{ij}=II(r_i,r_j)$。这里的 $h$ 是参数基下的矩阵。由第一基本形式的定义、混合偏导相等及内积的乘积求导，
$2\langle\partial_i r_j,r_k\rangle=\partial_i g_{jk}+\partial_j g_{ik}-\partial_k g_{ij}.$
因此切向分量的系数正是 `def.christoffel-symbol` 定义的 $\Gamma^l_{ij}$，其下标 $i,j$ 对称。由第二基

> 续见 proofs/imp.dg-gauss.6.md
