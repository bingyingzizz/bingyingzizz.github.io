# 挠积的特征对偶　`prop.character-tor-ext`
对任意含幺环，挠积的特征对偶是扩展群
layer 30 · 命题 · 平坦模 · 同调代数
[在星图里打开](../#n=prop.character-tor-ext)　·　[节点索引](../index.md)

取 `def.character-module`（下文仍使用原有记号）。记阿贝尔群 $X$ 的特征对偶为 $X^+=\operatorname{Hom}_{\mathbb Z}(X,\mathbb Q/\mathbb Z)$。对右 $R$-模 $A$、左 $R$-模 $M$ 和 $i\ge0$，有自然同构
$$\operatorname{Tor}^R_i(A,M)^+\cong\operatorname{Ext}^i_{R^{\mathrm{op}}}(A,M^+),$$
其中 $(\chi r)(m)=\chi(rm)$。这里扩展群在右 $R$-模范畴中计算，即把 $A,M^+$ 都看成反环上的左模。

## 为什么成立（入边，证明在 proofs/）
- …另有入边，续页见 [第 2 页](./prop.character-tor-ext.2.md)

## 它能推出什么 / 谁在用它
- …另有出边，续页见 [第 4 页](./prop.character-tor-ext.4.md)

refs: Weibel, An Introduction to Homological Algebra, Definition 3.2.3 and proof of Proposition 3.2.4, pp. 69–70（零次配对，正次由消解推出）

引用：`prop.character-tor-ext`（内容 v1.0.0）· CC BY 4.0 [LICENSE.txt](../LICENSE.txt)
