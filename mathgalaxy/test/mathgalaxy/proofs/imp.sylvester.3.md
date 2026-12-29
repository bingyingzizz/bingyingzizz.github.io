# 从顺序主子式逐阶配方
`imp.sylvester` · 推出 · strong 边 · 根 `../`

`prop.positive-spectrum` 正定与半正定的谱判据 + `prop.char-poly-splits` 复特征多项式的分解与根的和、积 + `prop.det-invertible` 行列式非零与可逆性 + `thm.det-exists-unique` 行列式的存在唯一性 + `prop.det-laplace` Laplace 展开 → `thm.sylvester-criterion` Sylvester 判据

$$\begin{pmatrix}x\\t\end{pmatrix}^{\dagger}A_k\begin{pmatrix}x\\t\end{pmatrix}=(x+tu)^{\dagger}B(x+tu)+d|t|^2.$$
两项非负，同时为零要求 $t=0$ 且 $x=0$。归纳得 $A$ 正定。

> 例如 $\operatorname{diag}(0,-1)$ 的顺序主子式全为零，但在第二个坐标向量上的二次型值为负。
