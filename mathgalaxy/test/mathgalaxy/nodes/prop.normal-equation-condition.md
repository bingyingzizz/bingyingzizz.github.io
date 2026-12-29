# 法方程的谱条件数　`prop.normal-equation-condition`
法方程的谱条件数
layer 44 · 命题 · 矩阵分解与最小二乘 · 抽象代数
[在星图里打开](../#n=prop.normal-equation-condition)　·　[节点索引](../index.md)

所属主题 · [列满秩最小二乘](./thm.least-squares.md)

设实或复矩阵 $A$ 有 $m\ge n\ge1$，列满秩。记谱条件数为 $\kappa_2(A)$，奇异值为 $\sigma_1(A)\ge\cdots\ge\sigma_n(A)>0$。则
$$\kappa_2(A)=\frac{\sigma_1(A)}{\sigma_n(A)},\qquad \kappa_2(A^{\dagger}A)=\kappa_2(A)^2.$$

## 为什么成立（入边，证明在 proofs/）
- …另有入边，续页见 [第 2 页](./prop.normal-equation-condition.2.md)

refs: T. A. Driscoll and R. J. Braun, Fundamentals of Numerical Computation, §1.1 and §3.2, Definition 3.2.3 and Theorem 3.2.4（实矩阵情形。复矩阵用奇异值分解推导，舍入例子按双精度间距直接计算）；L. N. Trefethen and D. Bau, Numerical Linear Algebra, Lecture 5, Theorems 5.4–5.5, p. 34（从奇异值与特征值的关系推得平方公式）

> 说明见 `notes/prop.normal-equation-condition.md`

引用：`prop.normal-equation-condition`（内容 v1.0.0）· CC BY 4.0 [LICENSE.txt](../LICENSE.txt)
