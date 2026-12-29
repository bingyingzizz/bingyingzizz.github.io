# Cayley–Hamilton 定理　`thm.cayley-hamilton`
定理（Cayley–Hamilton）：$\chi_T(T) = 0$
layer 22 · 定理 · 特征值与 Jordan 型 · 抽象代数
[在星图里打开](../#n=thm.cayley-hamilton)　·　[节点索引](../index.md)

设 $T : V \to V$ 是有限维 $K$-向量空间上的线性映射，$\chi_T$ 是它的特征多项式。把 $\chi_T$ 里出现的 $x$ 换成 $T$（常数项乘 $I$），得到算子 $\chi_T(T)$。则

$$\chi_T(T) = 0$$

右边是**零算子**。

矩阵形式：对 $A \in M_n(K)$ 有 $\chi_A(A) = 0$（零矩阵）。

## 为什么成立（入边，证明在 proofs/）
- …另有入边，续页见 [第 2 页](./thm.cayley-hamilton.2.md)

## 它能推出什么 / 谁在用它
- …另有出边，续页见 [第 3 页](./thm.cayley-hamilton.3.md)

refs: S. Axler, Linear Algebra Done Right, 4th ed., 9.64 (real and complex cases)；Horn–Johnson, Matrix Analysis, 2nd ed., Ch. 1；Hoffman–Kunze, Linear Algebra, Ch. 6；Lang, Linear Algebra

> 说明见 `notes/thm.cayley-hamilton.md`

引用：`thm.cayley-hamilton`（内容 v1.0.0）· CC BY 4.0 [LICENSE.txt](../LICENSE.txt)
