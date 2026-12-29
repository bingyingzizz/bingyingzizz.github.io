# 最小范数的最小二乘解　`prop.pseudoinverse-minimal-solution`
最小范数的最小二乘解
layer 44 · 命题 · 矩阵分解与最小二乘 · 抽象代数
[在星图里打开](../#n=prop.pseudoinverse-minimal-solution)　·　[节点索引](../index.md)

所属主题 · [伪逆](./def.pseudoinverse.md)

给定实或复矩阵 $A$ 与匹配的向量 $b$，使 $\|Ax-b\|_2$ 最小的解中，唯一欧氏范数最小者为 $A^+b$。

## 为什么成立（入边，证明在 proofs/）
- …另有入边，续页见 [第 2 页](./prop.pseudoinverse-minimal-solution.2.md)

refs: S. Axler, Linear Algebra Done Right, 4th ed., §6C, 6.70(a)–(b), p. 222（原书用正交投影，此处用奇异向量坐标）

## 说明
任意秩时最小二乘解集的法方程与拟合向量详见 `prop.least-squares-general`；这里进一步用伪逆选出唯一范数最小者。

引用：`prop.pseudoinverse-minimal-solution`（内容 v1.0.0）· CC BY 4.0 [LICENSE.txt](../LICENSE.txt)
