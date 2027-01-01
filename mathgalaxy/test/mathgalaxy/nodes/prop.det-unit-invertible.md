# 行列式为单位与矩阵可逆　`prop.det-unit-invertible`
交换含幺环上的行列式单位判据
layer 27 · 命题 · 矩阵与行列式 · 抽象代数
[在星图里打开](../#n=prop.det-unit-invertible)　·　[节点索引](../index.md)

特例 · [行列式非零与可逆性](./prop.det-invertible.md)
所属主题 · [可逆矩阵](./def.invertible-matrix.md)

设 $K$ 是交换含幺环，$n\ge0$，$A\in M_n(K)$。则 $A$ 存在双侧逆矩阵（$AA^{-1}=A^{-1}A=I_n$），当且仅当 $\det A$ 是 $K$ 的可逆元，即
$$\det A\in K^\times.$$
当 $n=0$ 时，唯一空矩阵 $I_0$ 是自身的逆，且 $\det I_0=1$。

## 为什么成立（入边，证明在 proofs/）
- …另有入边，续页见 [第 2 页](./prop.det-unit-invertible.2.md)

## 它能推出什么 / 谁在用它
- …另有出边，续页见 [第 4 页](./prop.det-unit-invertible.4.md)

refs: K. Hoffman and R. Kunze, Linear Algebra, 2nd ed., §5.4, Theorem 4, p. 160（交换环上要求行列式可逆；零阶情形按空积直接验证）

> 说明见 `notes/prop.det-unit-invertible.md`

引用：`prop.det-unit-invertible`（内容 v1.0.0）· CC BY 4.0 [LICENSE.txt](../LICENSE.txt)
