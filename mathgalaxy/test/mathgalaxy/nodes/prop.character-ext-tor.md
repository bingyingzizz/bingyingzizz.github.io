# 有限自由消解与特征对偶　`prop.character-ext-tor`
逐项有限自由消解使扩展群的特征对偶化为挠积
layer 32 · 命题 · 平坦模 · 同调代数
[在星图里打开](../#n=prop.character-ext-tor)　·　[节点索引](../index.md)

所属主题 · [挠积](./def.tor.md)

取 `def.character-module`（下文仍使用原有记号）。设 $L$ 为有逐项有限秩自由消解的左 $R$-模。对每个左模 $M$ 及 $i\ge0$，取特征对偶 $(-)^+=\operatorname{Hom}_{\mathbb Z}(-,\mathbb Q/\mathbb Z)$，其中 $M^+$ 的右作用为 $(\chi r)(m)=\chi(rm)$。有自然同构
$$\operatorname{Ext}^i_R(L,M)^+\cong\operatorname{Tor}_i^R(M^+,L).$$
若 $R$ 左 Noether，则每个有限生成左模都满足上述消解条件。

## 为什么成立（入边，证明在 proofs/）
- …另有入边，续页见 [第 2 页](./prop.character-ext-tor.2.md)

## 它能推出什么 / 谁在用它
- …另有出边，续页见 [第 5 页](./prop.character-ext-tor.5.md)

refs: Weibel, An Introduction to Homological Algebra, Lemma 3.2.6, pp. 70–71（逐项求值同构，正次由消解推出）

引用：`prop.character-ext-tor`（内容 v1.0.0）· CC BY 4.0 [LICENSE.txt](../LICENSE.txt)
