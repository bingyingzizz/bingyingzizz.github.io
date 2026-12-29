# 可除但不内射的模　`ex.divisible-not-injective`
二元多项式环上可除而不内射的商模
layer 17 · 例 · 内射模与可除群 · 同调代数
[在星图里打开](../#n=ex.divisible-not-injective)　·　[节点索引](../index.md)

所属主题 · [可除模](./def.divisible-module.md)

设 $k$ 是域，$R=k[x,y]$，$K$ 是 $R$ 的分式域。商模 $K/R$ 可除，却不是内射 $R$-模。具体地，在理想 $\mathfrak m=(x,y)$ 上有唯一的 $R$-线性映射 $h:\mathfrak m\to K/R$ 满足
$$h(x)=0,\qquad h(y)=\frac1x+R,$$
而 $h$ 不能延拓到 $R$。

## 为什么成立（入边，证明在 proofs/）
- …另有入边，续页见 [第 2 页](./ex.divisible-not-injective.2.md)

refs: C. A. Weibel, An Introduction to Homological Algebra (1994), Corollary 2.3.2, p. 39（主理想整环上的等价；二元多项式环上的反例在此直接证明）

## 说明
可除性保证每个主理想上的映射都能延拓。这里的障碍来自 $x,y$ 须由同一个元素给出像。因此 `thm.pid-injective-divisible` 不能推广到任意整环。

引用：`ex.divisible-not-injective`（内容 v1.0.0）· CC BY 4.0 [LICENSE.txt](../LICENSE.txt)
