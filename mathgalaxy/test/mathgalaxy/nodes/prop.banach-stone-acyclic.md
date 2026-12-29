# Banach 在 Stone 上零调　`prop.banach-stone-acyclic`
Banach 阿贝尔群在 Stone 空间上零调
layer 36 · 命题 · 凝聚态导出函子 · 凝聚态数学+同调代数
[在星图里打开](../#n=prop.banach-stone-acyclic)　·　[节点索引](../index.md)

固定 `def.condensed-set` 中的规模界 $\kappa$。设 $M$ 是 Banach 阿贝尔群，$\underline M$ 是由连续映射群构造的凝聚态阿贝尔群，$S$ 是测试界内的 Stone 空间。则对一切 $n>0$
$$H^n_{\mathrm{cond}}(S,\underline M)=0.$$

## 为什么成立（入边，证明在 proofs/）
- …另有入边，续页见 [第 2 页](./prop.banach-stone-acyclic.2.md)

## 它能推出什么 / 谁在用它
- …另有出边，续页见 [第 6 页](./prop.banach-stone-acyclic.6.md)

refs: B. Le Stum, An introduction to condensed mathematics (2025-03-10), Proposition 8.2.6, p. 150

## 说明
零次群是 $H^0_{\mathrm{cond}}(S,\underline M)=C(S,M)$，不是必为零。正次消失使用 `prop.cond-stone-cech-acyclic-criterion`；它给出从所有 Stone 满射的 Čech 正合性到导出截面消失的桥梁。

引用：`prop.banach-stone-acyclic`（内容 v1.0.0）· CC BY 4.0 [LICENSE.txt](../LICENSE.txt)
