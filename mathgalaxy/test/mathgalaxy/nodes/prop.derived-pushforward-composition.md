# 推前的复合　`prop.derived-pushforward-composition`
$Rf'_{*} \circ Rf_{*} = R(f' \circ f)_{*}$
layer 35 · 命题 · 层上同调 · 同调代数
[在星图里打开](../#n=prop.derived-pushforward-composition)　·　[节点索引](../index.md)

所属主题 · [拓扑斯的态射](./def.topos-morphism.md)

设 $\mathcal T\xrightarrow{f}\mathcal T'\xrightarrow{f'}\mathcal T''$ 为 Grothendieck 拓扑斯态射，$M$ 是 $\mathcal T$ 上的阿贝尔层。在下有界导出范畴上有自然同构

$$Rf'_{*} \circ Rf_{*} \;\cong\; R(f' \circ f)_{*},$$

并且有谱序列 $E^{p,q}_{2} = R^{p}f'_{*}\bigl(R^{q}f_{*}M\bigr) \implies R^{p+q}(f' \circ f)_{*}M$。

## 为什么成立（入边，证明在 proofs/）
- …另有入边，续页见 [第 2 页](./prop.derived-pushforward-composition.2.md)

refs: B. Le Stum, An introduction to condensed mathematics (2025), Exercise 7.55, p. 142

## 说明
直像保持内射对象使得同一个内射消解可用于计算复合导出函子。它并不保证一般系数层的高次直像消失，也不保证谱序列退化。

引用：`prop.derived-pushforward-composition`（内容 v1.0.0）· CC BY 4.0 [LICENSE.txt](../LICENSE.txt)
