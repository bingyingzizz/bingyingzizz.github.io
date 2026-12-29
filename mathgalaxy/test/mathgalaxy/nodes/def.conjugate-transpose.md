# 共轭转置　`def.conjugate-transpose`
矩阵的共轭转置
layer 20 · 定义 · 内积空间与正交性 · 抽象代数
[在星图里打开](../#n=def.conjugate-transpose)　·　[节点索引](../index.md)

相关性质与结果 · [共轭转置的运算律](./prop.conjugate-transpose-laws.md)

设 $A=(a_{ij})\in M_{m\times n}(\mathbb C)$。把各项取复共轭再转置得到**共轭转置**
$$A^{\dagger}=\overline A^{\mathsf T}\in M_{n\times m}(\mathbb C),\qquad (A^{\dagger})_{ij}=\overline{a_{ji}}.$$
若 $A$ 为实矩阵，则 $A^{\dagger}=A^{\mathsf T}$。

## 为什么成立（入边，证明在 proofs/）
- …另有入边，续页见 [第 2 页](./def.conjugate-transpose.2.md)

## 它能推出什么 / 谁在用它
- …另有出边，续页见 [第 3 页](./def.conjugate-transpose.3.md)

refs: S. Axler, Linear Algebra Done Right, 4th ed., 7.7–7.9

## 说明
共轭转置用于表示伴随算子。Moore–Penrose 伪逆记作 $A^+$。有些教材将代数余子式矩阵的转置称作伴随矩阵，须注意区分。

引用：`def.conjugate-transpose`（内容 v1.0.0）· CC BY 4.0 [LICENSE.txt](../LICENSE.txt)
