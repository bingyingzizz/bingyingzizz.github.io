# 特征标配对与 Hom 维数　`prop.character-inner-product-hom`
特征标配对给出等变映射空间的维数在域中的像
layer 32 · 命题 · 特征标与特征标表 · 抽象代数
[在星图里打开](../#n=prop.character-inner-product-hom)　·　[节点索引](../index.md)

设 $G$ 是有限群，$F$ 为域，且 $|G|\cdot1_F\ne0$，$V_1,V_2$ 是有限维表示，特征标分别为 $\chi_{V_1},\chi_{V_2}$。则在 $F$ 中
$$\langle\chi_{V_1},\chi_{V_2}\rangle=\bigl(\dim_F\operatorname{Hom}_G(V_1,V_2)\bigr)\cdot1_F;$$
$\operatorname{char}F=0$ 时即 $\langle\chi_{V_1},\chi_{V_2}\rangle=\dim_F\operatorname{Hom}_G(V_1,V_2)$。

## 为什么成立（入边，证明在 proofs/）
- …另有入边，续页见 [第 2 页](./prop.character-inner-product-hom.2.md)

## 它能推出什么 / 谁在用它
- …另有出边，续页见 [第 6 页](./prop.character-inner-product-hom.6.md)

refs: P. Etingof et al., Introduction to representation theory, arXiv:0901.0827v5, Theorem 3.8, p. 37（原书取反向 Hom，本文用取逆换元交换配对次序，并推广到群阶可逆的域）

> 说明见 `notes/prop.character-inner-product-hom.md`

引用：`prop.character-inner-product-hom`（内容 v1.0.0）· CC BY 4.0 [LICENSE.txt](../LICENSE.txt)
