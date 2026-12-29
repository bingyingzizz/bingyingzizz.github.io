# Sylvester 判据　`thm.sylvester-criterion`
定理（Sylvester）：正定性 $\iff$ 各阶顺序主子式为正
layer 43 · 定理 · 内积空间与正交性 · 抽象代数
[在星图里打开](../#n=thm.sylvester-criterion)　·　[节点索引](../index.md)

所属主题 · [正定矩阵](./def.positive-definite-matrix.md)

设 $A$ 为 $n$ 阶实对称或复 Hermite 矩阵，$D_k$ 为它的 $k$ 阶顺序主子式。则 $A$ 正定当且仅当 $D_1,\ldots,D_n$ 全正，也等价于所有主子式全正。

## 为什么成立（入边，证明在 proofs/）
- …另有入边，续页见 [第 2 页](./thm.sylvester-criterion.2.md)

## 它能推出什么 / 谁在用它
- …另有出边，续页见 [第 5 页](./thm.sylvester-criterion.5.md)

refs: S. H. Low, Power System Analysis, 2026-10-09 draft, p. 1010, Theorem A.5(1)；Horn–Johnson, Matrix Analysis, 2nd ed., Corollary 7.1.5, p. 430, Theorem 7.2.5(b), p. 439（原书用特征值交错，本证明逐阶配方）

## 说明
顺序主子式只需计算 $n$ 个。半正定时，只检查顺序主子式非负并不充分，要检查所有主子式非负。

引用：`thm.sylvester-criterion`（内容 v1.0.0）· CC BY 4.0 [LICENSE.txt](../LICENSE.txt)
