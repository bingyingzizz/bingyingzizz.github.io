# 用坐标变换矩阵计算两种括号的乘积
`imp.lagrange-bracket` · 推出 · strong 边 · 根 `../`

`prop.poisson-laws` Poisson 括号的运算律 + `thm.darboux` Darboux 定理 + `def.lagrange-bracket` Lagrange 括号 + `prop.differential-chain-rule` 切映射的链式法则 → `prop.lagrange-poisson-matrices` Lagrange 与 Poisson 括号矩阵

二形式在一组坐标下的矩阵指以 $\omega(\partial_{z_i},\partial_{z_j})$ 为 $(i,j)$ 元的矩阵。在 Darboux 坐标 $z$ 下，它就是 $J_0$。令 $A$ 的 $(a,i)$ 元为 $\partial u_a/\partial z_i$。两组都是坐标，故 $A$ 可逆。由链式法则，$\partial_{u_a}=\sum_i(A^{-1})_{ia}\,\partial_{z_i}$，故 $L=(A^{-1})^{\mathsf T}J_0A^{-1}$。Poisson 括号的坐标公式写成 $\{f,g\}=\sum_{i,j}\frac{\partial f}{\partial z_i}(J_0)_{ij}\frac{\partial g}{\partial z_j}$，取 $f=u_a,\ g=u_b$ 得 $P=AJ_0A^{\mathsf T}$。因 $J_0^2=-I$，两式相乘即得 $LP=-I$。按 Darboux 坐标的定义，$u$ 是 Darboux 坐标当且仅当辛形式在 $u$ 下的矩阵为 $J_0$，即 $L=J_0$。
