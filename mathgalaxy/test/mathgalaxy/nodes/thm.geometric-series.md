# 几何级数　`thm.geometric-series`
几何级数
layer 24 · 定理 · 数项级数的敛散性 · 数学分析
[在星图里打开](../#n=thm.geometric-series)　·　[节点索引](../index.md)

设 $q \in \mathbb{R}$。则级数 $\sum_{n=0}^{\infty} q^{n}$ 收敛**当且仅当** $|q| < 1$；此时

$$\sum_{n=0}^{\infty} q^{n} = \frac{1}{1 - q}.$$

## 它能推出什么 / 谁在用它
- ⇒ [`ex.shrinking-without-volume-bound`](../nodes/ex.shrinking-without-volume-bound.md) 相对体积退化时微分可失效

- …另有出边，续页见 [第 4 页](./thm.geometric-series.4.md)

## 为什么成立（入边，证明在 proofs/）
- …另有入边，续页见 [第 2 页](./thm.geometric-series.2.md)

refs: J. Lebl, Basic Analysis I, v6.3, 2.5.5

## 说明
根值和比值判别法的收敛部分常用几何级数控制尾项。一般比较判别法也可与其他已知收敛的级数比较。

$q=0$ 时正次幂全为零。若 $0<|q|<1$，令 $h=1/|q|-1>0$，由 Bernoulli 不等式有 $|q|^n\le 1/(1+nh)\to0$。若 $|q|\ge1$，通项不趋于零。

引用：`thm.geometric-series`（内容 v1.0.0）· CC BY 4.0 [LICENSE.txt](../LICENSE.txt)
