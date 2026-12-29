# Courant–Fischer 极小极大原理　`thm.courant-fischer`
Courant–Fischer：第 $k$ 个特征值的变分刻画
layer 42 · 定理 · 内积空间与正交性 · 抽象代数
[在星图里打开](../#n=thm.courant-fischer)　·　[节点索引](../index.md)

设 $A$ 是 $n$ 阶 Hermite 矩阵，特征值按重数排列为 $\lambda_1\ge\cdots\ge\lambda_n$。对 $1\le k\le n$，令 $S,T$ 遍历指定维数的复子空间，则
$$\lambda_k=\max_{\dim S=k}\min_{0\ne x\in S}R_A(x)=\min_{\dim T=n-k+1}\max_{0\ne x\in T}R_A(x).$$
实对称矩阵取实子空间时同样成立。

## 为什么成立（入边，证明在 proofs/）
- …另有入边，续页见 [第 2 页](./thm.courant-fischer.2.md)

## 它能推出什么 / 谁在用它
- …另有出边，续页见 [第 4 页](./thm.courant-fischer.4.md)

refs: Horn–Johnson, Matrix Analysis, 2nd ed., §4.2, variational characterizations；N. J. Higham, Eigenvalue Inequalities for Hermitian Matrices (2021), Courant–Fischer theorem

## 说明
取 $k=1$ 得最大 Rayleigh 商，取 $k=n$ 得最小 Rayleigh 商。中间的特征值也由上述两种变分公式给出，子空间的维数随特征值的序号而定。

引用：`thm.courant-fischer`（内容 v1.0.0）· CC BY 4.0 [LICENSE.txt](../LICENSE.txt)
