# 提出主特征值的幂，再比较正交分量
`imp.hermitian-power-iteration` · 推出 · strong 边 · 根 `../`

`cor.hermitian-spectral` Hermite 矩阵谱定理 → `prop.hermitian-power-iteration` Hermite 矩阵的幂迭代

由 Hermite 矩阵谱定理取标准正交特征基 $u_i$，写 $x=\sum_i c_i u_i$，其中 $c_1\ne0$。于是
$$A^kx=\lambda_1^k(c_1u_1+w_k),\qquad w_k=\sum_{i>1}c_i(\lambda_i/\lambda_1)^ku_i.$$
两项正交，故 $A^kx\ne0$，且 $\|w_k\|^2\le q^{2k}\sum_{i>1}|c_i|^2$。归一化后到 $L$ 的距离为 $\|w_k\|/\sqrt{|c_1|^2+\|w_k\|^2}$，至多为 $\|w_k\|/|c_1|$。若 $\lambda_1<0$，归一化仍留下交替的符号。

Rayleigh 商不受非零倍数影响。展开并用正交性消去交叉项得
$$R_A(x_k)-\lambda_1=\frac{\sum_{i>1}(\lambda_i-\lambda_1)|c_i|^2|\lambda_i/\lambda_1|^{2k}}{|c_1|^2+\|w_k\|^2}.$$
分母至少是 $|c_1|^2$，分子的绝对值至多是 $2|\lambda_1|\|w_k\|^2$，故有第二个估计。
