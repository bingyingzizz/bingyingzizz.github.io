# 在支撑外补零并在邻域内作有限和
`imp.partition-weighted-sum` · 推出 · strong 边 · 根 `../`

`def.partition-of-unity` 单位分解 + `def.continuous-map` 连续映射 + `def.locally-finite-family` 局部有限族 → `prop.partition-weighted-sum` 单位分解的加权和

在 $U_i$ 内，$g_i$ 是两个连续函数之积。在 $U_i$ 外的每一点，开集 $X\setminus\operatorname{supp}\rho_i$ 是该点的邻域，$g_i$ 在其中恒为零。所以每项连续。每一点都有仅遇有限个支撑的开邻域，其上总和等于有限个连续函数之和，故处处连续。若 $x\in U_j$ 且局部函数相容，每个权重非零的项都满足 $x\in U_i$ 且 $f_i(x)=f_j(x)$，故 $g(x)=f_j(x)\sum_i\rho_i(x)=f_j(x)$。
