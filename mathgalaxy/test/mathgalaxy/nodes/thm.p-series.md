# p-级数　`thm.p-series`
$p$-级数的敛散性（$p$-Series）
layer 28 · 定理 · 数项级数的敛散性 · 数学分析
[在星图里打开](../#n=thm.p-series)　·　[节点索引](../index.md)

设 $p \in \mathbb{R}$。则级数

$$\sum_{n=1}^{\infty} \frac{1}{n^{p}}$$

收敛**当且仅当** $p > 1$。

## 它能推出什么 / 谁在用它
- ⇒ [`prop.bv-oscillation`](../nodes/prop.bv-oscillation.md) 幂次振荡函数有界变差的临界指数
- ⇒ [`thm.ratio-test`](../nodes/thm.ratio-test.md) 比值判别法（d'Alembert）

- …另有出边，续页见 [第 4 页](./thm.p-series.4.md)

## 为什么成立（入边，证明在 proofs/）
- …另有入边，续页见 [第 2 页](./thm.p-series.2.md)

refs: J. Lebl, Basic Analysis I, v6.3, 2.5.17

## 说明
调和级数对应 $p=1$，凝聚后每一项都等于一。平方倒数级数对应 $p=2$，凝聚后公比为 $1/2$。凝聚判别法比较的是敛散性，两个级数的和未必相等。

通项的根值总趋于 $1$，因此 `thm.root-test` 分不出这里的收敛与发散情形。

引用：`thm.p-series`（内容 v1.0.0）· CC BY 4.0 [LICENSE.txt](../LICENSE.txt)
