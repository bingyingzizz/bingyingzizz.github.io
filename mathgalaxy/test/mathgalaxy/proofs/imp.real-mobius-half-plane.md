# 比较虚部，并将矩阵的行列式归一化
`imp.real-mobius-half-plane` · 推出 · strong 边 · 根 `../`

`prop.mobius-group` 分式线性变换成群 + `thm.first-iso` 群的第一同构定理 → `prop.real-mobius-half-plane` 实分式线性变换与上半平面

非实点处 $cz+d\ne0$。分子分母同乘 $c\bar z+d$，取虚部得
$$\operatorname{Im}T(z)=\frac{\Delta\operatorname{Im}z}{|cz+d|^2}.$$
因此像所在的半平面由行列式符号唯一决定。逆映射可以取系数矩阵 $\begin{pmatrix}d&-b\\-c&a\end{pmatrix}$，行列式仍为 $\Delta$，故所得像填满相应半平面。

当 $\Delta>0$ 时把矩阵除以 $\sqrt{\Delta}$ 得行列式为一的实矩阵，而变换不变。由分式线性变换的群结构，矩阵到变换的对应保持乘法，因而是群同态，核由标量矩阵构成。行列式为一的实标量矩阵只有 $\pm I$，故由群的第一同构定理得到结论。
