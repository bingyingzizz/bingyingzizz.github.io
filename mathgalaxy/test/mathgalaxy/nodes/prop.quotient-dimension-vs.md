# 商空间的维数　`prop.quotient-dimension-vs`
商空间的维数
layer 23 · 命题 · 线性映射与秩 · 抽象代数
[在星图里打开](../#n=prop.quotient-dimension-vs)　·　[节点索引](../index.md)

所属主题 · [商空间](./def.quotient-vs.md)

若 $U$ 是 $V$ 的子空间，则
$$\dim V=\dim U+\dim(V/U).$$
任意维时用选择公理，右边是基数加法，即取两组基的不交并的基数。有限维时 $\dim(V/U)=\dim V-\dim U$，且 $\dim U=\dim V$ 当且仅当 $U=V$。

## 为什么成立（入边，证明在 proofs/）
- …另有入边，续页见 [第 2 页](./prop.quotient-dimension-vs.2.md)

## 它能推出什么 / 谁在用它
- …另有出边，续页见 [第 5 页](./prop.quotient-dimension-vs.5.md)

refs: S. Axler, Linear Algebra Done Right, 4th ed., 2.37, 2.39, 3.105 (finite dimension)

## 说明
无限基数不能这样消去。$K[x]$ 与 $xK[x]$ 分别以从 $1$ 和从 $x$ 开始的各次幂为基，都可数维。但每个陪集由常数项唯一确定，商空间是一维的。

引用：`prop.quotient-dimension-vs`（内容 v1.0.0）· CC BY 4.0 [LICENSE.txt](../LICENSE.txt)
