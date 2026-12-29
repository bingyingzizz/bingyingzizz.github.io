# Hermite 矩阵谱定理　`cor.hermitian-spectral`
Hermite 矩阵的实谱与酉对角化
layer 41 · 推论 · 内积空间与正交性 · 抽象代数
[在星图里打开](../#n=cor.hermitian-spectral)　·　[节点索引](../index.md)

复方阵 $A$ 是 Hermite 矩阵，当且仅当存在酉矩阵 $U$ 和实对角矩阵 $D$ 使 $A=UDU^{\dagger}$。此时全部特征值为实数，且对应于不同特征值的特征向量相互正交。

## 为什么成立（入边，证明在 proofs/）
- [`thm.spectral-matrix`](../nodes/thm.spectral-matrix.md) 复正规矩阵谱定理 + [`prop.conjugate-transpose-laws`](../nodes/prop.conjugate-transpose-laws.md) 共轭转置的运算律：在正交特征基下比较对角阵和它的共轭转置　[proofs/imp.hermitian-spectral.md](../proofs/imp.hermitian-spectral.md)

- …另有入边，续页见 [第 2 页](./cor.hermitian-spectral.2.md)

## 它能推出什么 / 谁在用它
- …另有出边，续页见 [第 4 页](./cor.hermitian-spectral.4.md)

refs: S. Axler, Linear Algebra Done Right, 4th ed., §7A, 7.22 and §7B, 7.31 (normal operators)

引用：`cor.hermitian-spectral`（内容 v1.0.0）· CC BY 4.0 [LICENSE.txt](../LICENSE.txt)
