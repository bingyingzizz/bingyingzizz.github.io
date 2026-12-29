# 有限集的基本性质　`prop.finite-set-laws`
有限集的基本性质
layer 13 · 命题 · 基数与等势 · 集合论
[在星图里打开](../#n=prop.finite-set-laws)　·　[节点索引](../index.md)

所属主题 · [有限集与无限集](./def.finite-set.md)

1. 有限集到自身的映射是单射，当且仅当它是满射。
2. 有限集不与自己的任何真子集等势。
3. 与一个有限集等势的自然数只有一个。
4. 有限集的子集有限，有限集在任何映射下的像有限。
5. 两个有限集的并与笛卡尔积都有限。
6. 自然数集 $\mathbb N$ 是无限集。

## 为什么成立（入边，证明在 proofs/）
- …另有入边，续页见 [第 2 页](./prop.finite-set-laws.2.md)

## 它能推出什么 / 谁在用它
- …另有出边，续页见 [第 5 页](./prop.finite-set-laws.5.md)

refs: H. B. Enderton, Elements of Set Theory (1977), Chapter 6, Finite Sets

## 说明
第 1 条不能推广到无限集。映射 $n\mapsto n+1$ 是 $\mathbb N$ 到自身的单射，但取不到 $0$。

这些结论在 ZF 中成立，证明中的取最小元都在自然数里进行，不需要选择公理。

引用：`prop.finite-set-laws`（内容 v1.0.0）· CC BY 4.0 [LICENSE.txt](../LICENSE.txt)
