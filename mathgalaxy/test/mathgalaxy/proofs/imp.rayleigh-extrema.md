# 用特征基求界，再沿任意实参数方向求导
`imp.rayleigh-extrema` · 推出 · strong 边 · 根 `../`

`cor.hermitian-spectral` Hermite 矩阵谱定理 + `thm.spectral-matrix-real` 实对称矩阵谱定理 → `prop.rayleigh-extrema` Rayleigh 商的取值与驻点

用 Hermite 矩阵谱定理或实对称矩阵谱定理取标准正交特征基 $u_i$。若 $x=\sum_i c_i u_i$，则
$$R_A(x)=\frac{\sum_i\lambda_i|c_i|^2}{\sum_i|c_i|^2}.$$
这是实数的加权平均。它等于最大值时，所有严格较小的特征值对应的权都为零，反过来也成立。最小值同理。两端分别可取 $u_1,u_n$。

令 $r=R_A(x)$。对实数 $t$ 展开分子和分母，线性项分别为 $2t\operatorname{Re}(h^{\dagger}Ax)$ 和 $2t\operatorname{Re}(h^{\dagger}x)$。故
$$\left.\frac{d}{dt}R_A(x+th)\right|_{t=0}=\frac{2\operatorname{Re}(h^{\dagger}(Ax-rx))}{x^{\dagger}x}.$$
分母在该点非零，商实可微。若导数对每个 $h$ 都为零，取 $h=Ax-rx$ 得 $Ax=rx$。反之若 $x$ 为特征向量，其特征值就是 $r$，所有方向导数均为零。
