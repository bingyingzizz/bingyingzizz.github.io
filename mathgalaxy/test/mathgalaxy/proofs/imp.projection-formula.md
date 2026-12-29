# 在投影点处分解误差
`imp.projection-formula` · 推出 · strong 边 · 根 `../`

`prop.orthogonal-splitting` 有限维子空间的正交分解 + `prop.orthonormal-coordinates` 标准正交组的坐标与范数 + `prop.inner-pythagoras` 内积空间的勾股定理 → `thm.projection-formula` 最佳逼近与投影公式

有限维子空间的正交分解保证 $P_Uv$ 存在且唯一。对 $U$ 的任一标准正交基，因 $v-P_Uv\perp U$，有 $\langle P_Uv,e_j\rangle=\langle v,e_j\rangle$。由标准正交组的坐标公式，
$$P_Uv=\sum_j\langle v,e_j\rangle e_j,\qquad \|P_Uv\|^2=\sum_j|\langle v,e_j\rangle|^2.$$

对任意 $u\in U$，残差 $v-P_Uv$ 与 $P_Uv-u$ 正交。由勾股定理，
$$\|v-u\|^2=\|v-P_Uv\|^2+\|P_Uv-u\|^2.$$
第二项恰在 $u=P_Uv$ 时为零，故最近点唯一。取 $u=0$ 并代入上述范数公式，即得 Bessel 不等式。
