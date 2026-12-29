# Fermat 引理　`thm.fermat`
Fermat 引理：内点极值 $\implies$ 导数为零
layer 24 · 定理 · 微分中值定理与 Taylor · 数学分析
[在星图里打开](../#n=thm.fermat)　·　[节点索引](../index.md)

设实值函数 $f$ 在 $x_0$ 的某个邻域上有定义、在 $x_0$ 处可导，且 $x_0$ 是 $f$ 的局部极值点。则

$$f'(x_0) = 0$$

## 它能推出什么 / 谁在用它
- ⇒ [`thm.rolle`](../nodes/thm.rolle.md) Rolle 中值定理
- ⇒ [`thm.lagrange-multiplier`](../nodes/thm.lagrange-multiplier.md) Lagrange 乘子法

## 为什么成立（入边，证明在 proofs/）
- …另有入边，续页见 [第 2 页](./thm.fermat.2.md)

refs: J. Lebl, Basic Analysis I, v6.3, Lemma 4.2.2, pp. 162–163

## 说明
内点极值在可导时必为驻点。反之，$x^3$ 在 $0$ 处导数为零，却没有极值。$|x|$ 在 $0$ 处取极小值而不可导。区间端点还须另行检查，例如 $f(x)=x$ 在 $[0,1]$ 上于 $0$ 取最小值，而右导数 $f'_+(0)=1$。

引用：`thm.fermat`（内容 v1.0.0）· CC BY 4.0 [LICENSE.txt](../LICENSE.txt)
