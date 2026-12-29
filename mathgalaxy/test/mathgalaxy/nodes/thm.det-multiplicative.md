# 行列式的乘性　`thm.det-multiplicative`
$\det(AB) = \det A \cdot \det B$
layer 22 · 定理 · 矩阵与行列式 · 抽象代数
[在星图里打开](../#n=thm.det-multiplicative)　·　[节点索引](../index.md)

所属主题 · [行列式](./def.determinant.md)

设 $K$ 为域。对 $A, B \in M_n(K)$ 及 $c\in K$：

$$\det(AB) = \det A \cdot \det B, \qquad \det A^{\mathsf T} = \det A, \qquad \det(cA) = c^{n} \det A$$

因此若 $A$ 可逆，则 $\det(A^{-1}) = (\det A)^{-1}$。

## 为什么成立（入边，证明在 proofs/）
- …另有入边，续页见 [第 2 页](./thm.det-multiplicative.2.md)

## 它能推出什么 / 谁在用它
- …另有出边，续页见 [第 4 页](./thm.det-multiplicative.4.md)

refs: S. Axler, Linear Algebra Done Right, 4th ed., 9.49, p. 357 (real and complex cases)；D. Margalit and J. Rabinoff, Interactive Linear Algebra, §4.1.2, Multiplicativity Property, p. 196（实矩阵行列式的乘法性）；K. Hoffman and R. Kunze, Linear Algebra, 2nd ed., §5.3, Theorem 3, p. 154（乘法性）；§5.4, pp. 156–157（转置）；§5.2, p. 142（数乘公式由多重线性推出）

> 说明见 `notes/thm.det-multiplicative.md`

引用：`thm.det-multiplicative`（内容 v1.0.0）· CC BY 4.0 [LICENSE.txt](../LICENSE.txt)
