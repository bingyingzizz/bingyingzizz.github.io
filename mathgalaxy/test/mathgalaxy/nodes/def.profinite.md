# 投射有限空间　`def.profinite`
投射有限空间
layer 13 · 定义 · Stone 与 Stonean · 拓扑学
[在星图里打开](../#n=def.profinite)　·　[节点索引](../index.md)

称一个拓扑空间为**投射有限空间**（profinite space），如果它同胚于有限离散空间的逆极限
$$X\cong\varprojlim_{i\in I}X_i.$$
这里 $I$ 为非空有向集。对 $i\le j$ 给定连续映射 $p_{ji}:X_j\to X_i$，满足 $p_{ii}=1_{X_i}$ 和 $p_{ji}p_{kj}=p_{ki}$。极限的点是满足 $p_{ji}(x_j)=x_i$ 的相容族，拓扑取自乘积的子空间拓扑。

## 它能推出什么 / 谁在用它
- ⇒ [`thm.stone-profinite`](../nodes/thm.stone-profinite.md) Stone ⟺ 投射有限

- …另有出边，续页见 [第 3 页](./def.profinite.3.md)

## 为什么成立（入边，证明在 proofs/）
- …另有入边，续页见 [第 2 页](./def.profinite.2.md)

refs: B. Le Stum, An introduction to condensed mathematics (10 March 2025), Definition 2.2.8 and Exercise 2.18, p. 48.

> 说明见 `notes/def.profinite.md`

引用：`def.profinite`（内容 v1.0.0）· CC BY 4.0 [LICENSE.txt](../LICENSE.txt)
