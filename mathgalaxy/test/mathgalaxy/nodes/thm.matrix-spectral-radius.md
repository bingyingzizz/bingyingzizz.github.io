# 谱半径公式　`thm.matrix-spectral-radius`
矩阵幂的增长率与谱半径公式
layer 39 · 定理 · 内积空间与正交性 · 抽象代数
[在星图里打开](../#n=thm.matrix-spectral-radius)　·　[节点索引](../index.md)

一般结论 · [Banach 代数的谱半径公式](./thm.banach-spectral-radius.md)

设 $A\in M_n(\mathbb C)$，$n\ge1$。谱半径在相似变换下不变，且对任一从属范数都有 $\rho(A)\le\|A\|$。

若 $N$ 是矩阵空间上的任意向量范数，则
$$\lim_{k\to\infty} N(A^k)^{1/k}=\rho(A).$$
特别地，$A^k\to0$ 当且仅当 $\rho(A)<1$。

## 为什么成立（入边，证明在 proofs/）
- …另有入边，续页见 [第 2 页](./thm.matrix-spectral-radius.2.md)

refs: Horn & Johnson, Matrix Analysis, 2nd ed., §5.6, Thm. 5.6.9, Lemma 5.6.10, Thm. 5.6.12 and Cor. 5.6.14, pp. 347–349

## 说明
迭代 $x_{k+1}=Ax_k+b$ 若有不动点 $x_*$，则 $x_k-x_*=A^k(x_0-x_*)$。要让每个初值都收敛到它，只需检查谱半径。即使某个从属范数超过一，迭代也可能收敛。

引用：`thm.matrix-spectral-radius`（内容 v1.0.0）· CC BY 4.0 [LICENSE.txt](../LICENSE.txt)
