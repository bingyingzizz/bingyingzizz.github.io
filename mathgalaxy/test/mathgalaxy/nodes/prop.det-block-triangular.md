# 分块三角矩阵的行列式　`prop.det-block-triangular`
分块三角矩阵的行列式等于各对角块行列式之积
layer 20 · 命题 · 矩阵与行列式 · 抽象代数
[在星图里打开](../#n=prop.det-block-triangular)　·　[节点索引](../index.md)

所属主题 · [行列式](./def.determinant.md)

设 $A$ 为含幺交换环上的方阵。把行和列按同一组连续指标段分块，写成 $A=(A_{ij})_{1\le i,j\le r}$。若对所有 $i>j$ 都有 $A_{ij}=0$，或对所有 $i<j$ 都有 $A_{ij}=0$，则
$$\det A=\prod_{i=1}^r\det A_{ii}.$$

## 为什么成立（入边，证明在 proofs/）
- …另有入边，续页见 [第 2 页](./prop.det-block-triangular.2.md)

## 它能推出什么 / 谁在用它
- …另有出边，续页见 [第 3 页](./prop.det-block-triangular.3.md)

refs: H. C. Pinkham, Linear Algebra (2015), Theorem 11.3.5, p. 208（按保块置换分组，证明也适用于含幺交换环）

> 说明见 `notes/prop.det-block-triangular.md`

引用：`prop.det-block-triangular`（内容 v1.0.0）· CC BY 4.0 [LICENSE.txt](../LICENSE.txt)
