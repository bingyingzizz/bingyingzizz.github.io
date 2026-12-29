# Cholesky 分解　`prop.cholesky-positive`
Cholesky 分解
layer 45 · 命题 · 内积空间与正交性 · 抽象代数
[在星图里打开](../#n=prop.cholesky-positive)　·　[节点索引](../index.md)

实对称或复 Hermite 矩阵 $A$ 正定当且仅当存在对角元为正实数的下三角矩阵 $L$ 使 $A=LL^{\dagger}$。这样的 $L$ 唯一。

## 为什么成立（入边，证明在 proofs/）
- [`prop.positive-factor`](../nodes/prop.positive-factor.md) 正定矩阵的分解与内积刻画：首列由正平方根确定，余块递归分解　[proofs/imp.cholesky-positive.md](../proofs/imp.cholesky-positive.md)

- …另有入边，续页见 [第 2 页](./prop.cholesky-positive.2.md)

## 它能推出什么 / 谁在用它
- ⇒ [`thm.fundamental-theorem-surfaces`](../nodes/thm.fundamental-theorem-surfaces.md) 曲面论基本定理

- …另有出边，续页见 [第 3 页](./prop.cholesky-positive.3.md)

refs: Horn–Johnson, Matrix Analysis, 2nd ed., Corollary 7.2.9, p. 441（原书用 QR 分解，本证明按首列递归）

引用：`prop.cholesky-positive`（内容 v1.0.0）· CC BY 4.0 [LICENSE.txt](../LICENSE.txt)
