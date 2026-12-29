# 对象给出拓扑斯态射　`prop.topos-morphism-from-object`
$X \in \mathcal{C}$ 给出 $\widehat{X} : \mathbf{Set} \to \widehat{\mathcal{C}}$
layer 21 · 命题 · 拓扑斯 · 范畴论
[在星图里打开](../#n=prop.topos-morphism-from-object)　·　[节点索引](../index.md)

所属主题 · [拓扑斯的态射](./def.topos-morphism.md)

设 $\mathcal C$ 是小范畴。对象 $X$ 确定拓扑斯态射 $\widehat X:\mathbf{Set}\to\widehat{\mathcal C}$。对预层 $T$、集合 $E$ 及对象 $Y$，有
$$\begin{aligned}
\widehat X^{-1}T&=T(X),\\
(\widehat X_! E)(Y)&=E\times\mathrm{Hom}_{\mathcal C}(Y,X),\\
(\widehat X_* E)(Y)&=E^{\mathrm{Hom}_{\mathcal C}(X,Y)}.
\end{aligned}$$

## 为什么成立（入边，证明在 proofs/）
- …另有入边，续页见 [第 2 页](./prop.topos-morphism-from-object.2.md)

refs: Le Stum, An introduction to condensed mathematics, Exercise 3.52

## 说明
左伴随对每支箭头取一份 $E$ 的余积，右伴随对每支箭头取一份 $E$ 的积。无箭头时分别得到空集和单点集。

引用：`prop.topos-morphism-from-object`（内容 v1.0.0）· CC BY 4.0 [LICENSE.txt](../LICENSE.txt)
