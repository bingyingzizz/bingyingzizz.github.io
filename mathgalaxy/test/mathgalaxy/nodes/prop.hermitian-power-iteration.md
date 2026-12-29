# Hermite 矩阵的幂迭代　`prop.hermitian-power-iteration`
幂迭代逼近模最大的特征值与特征直线
layer 42 · 命题 · 内积空间与正交性 · 抽象代数
[在星图里打开](../#n=prop.hermitian-power-iteration)　·　[节点索引](../index.md)

设 $n\ge2$，Hermite 矩阵 $A$ 的特征值按模排列为 $|\lambda_1|>|\lambda_2|\ge\cdots\ge|\lambda_n|$。记 $q=|\lambda_2/\lambda_1|$。若 $x$ 在第一特征直线 $L$ 上的正交投影非零，则 $x_k=A^kx/\|A^kx\|$ 满足
$$\operatorname{dist}(x_k,L)=O(q^k),\qquad R_A(x_k)-\lambda_1=O(q^{2k}).$$

## 为什么成立（入边，证明在 proofs/）
- …另有入边，续页见 [第 2 页](./prop.hermitian-power-iteration.2.md)

refs: T. A. Driscoll and R. J. Braun, Fundamentals of Numerical Computation, §8.2, Power iteration, convergence rate

## 说明
模最大的特征值未必是最大的特征值。例如 $A=\operatorname{diag}(-3,2)$，从 $(1,1)^{\mathsf T}$ 出发，第一坐标每步变号，两个坐标的绝对值之比却按固定比例变化。

引用：`prop.hermitian-power-iteration`（内容 v1.0.0）· CC BY 4.0 [LICENSE.txt](../LICENSE.txt)
