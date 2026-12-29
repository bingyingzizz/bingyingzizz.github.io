# 无限集的 Dedekind 判据　`prop.dedekind-infinite`
无限集的 Dedekind 判据
layer 14 · 命题 · 基数与等势 · 集合论
[在星图里打开](../#n=prop.dedekind-infinite)　·　[节点索引](../index.md)

所属主题 · [Dedekind 无限集](./def.dedekind-infinite-set.md)

设 $X$ 是集合。在 ZF 中，以下三条等价：

1. $X$ 是 Dedekind 无限集。
2. 存在单射 $\mathbb N\to X$。
3. $X$ 有可数子集。

它们都推出 $X$ 是无限集。

## 为什么成立（入边，证明在 proofs/）
- …另有入边，续页见 [第 2 页](./prop.dedekind-infinite.2.md)

## 它能推出什么 / 谁在用它
- …另有出边，续页见 [第 5 页](./prop.dedekind-infinite.5.md)

refs: T. J. Jech, The Axiom of Choice (1973), Ch. 2 §5, Definition 2.6 and Lemma 2.7, p. 25；H. B. Enderton, Elements of Set Theory (1977), Chapter 6, Corollary 6P, p. 157 (full AC for ordinary infinitude)

## 说明
三条的等价以及它们推出无限，都不需要选择公理。反过来，要从 $X$ 无限得到这三条，这里用到可数选择公理，见 `prop.infinite-countable-subset`。

引用：`prop.dedekind-infinite`（内容 v1.0.0）· CC BY 4.0 [LICENSE.txt](../LICENSE.txt)
