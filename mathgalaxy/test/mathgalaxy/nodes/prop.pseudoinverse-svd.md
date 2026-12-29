# 伪逆的存在唯一性　`prop.pseudoinverse-svd`
伪逆的存在唯一性
layer 43 · 命题 · 矩阵分解与最小二乘 · 抽象代数
[在星图里打开](../#n=prop.pseudoinverse-svd)　·　[节点索引](../index.md)

所属主题 · [伪逆](./def.pseudoinverse.md)

每个实或复矩阵 $A$ 都有唯一的 Moore–Penrose 伪逆。若 $A=U\Sigma V^{\dagger}$ 为奇异值分解，则 $A^+=V\Sigma^+U^{\dagger}$，其中 $\Sigma^+$ 由 $\Sigma$ 的非零对角元取倒数后转置得到。可逆时 $A^+=A^{-1}$。

## 为什么成立（入边，证明在 proofs/）
- …另有入边，续页见 [第 2 页](./prop.pseudoinverse-svd.2.md)

## 它能推出什么 / 谁在用它
- …另有出边，续页见 [第 4 页](./prop.pseudoinverse-svd.4.md)

refs: S. Axler, Linear Algebra Done Right, 4th ed., 7.75, p. 275（伪逆的奇异值分解）；A. Ben-Israel and T. N. E. Greville, Generalized Inverses: Theory and Applications, 2nd ed., Ch. 1, §1, Ex. 1, p. 40 and §5, Theorem 4, p. 48（四个方程解的唯一性与存在性。此处由奇异值分解直接构造）

引用：`prop.pseudoinverse-svd`（内容 v1.0.0）· CC BY 4.0 [LICENSE.txt](../LICENSE.txt)
