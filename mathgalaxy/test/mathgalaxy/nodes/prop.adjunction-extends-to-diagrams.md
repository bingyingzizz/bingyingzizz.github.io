# 伴随延拓到图范畴　`prop.adjunction-extends-to-diagrams`
$F \dashv G \implies F_{I} \dashv G_{I}$（逐点）
layer 11 · 命题 · 伴随与反射 · 范畴论
[在星图里打开](../#n=prop.adjunction-extends-to-diagrams)　·　[节点索引](../index.md)

所属主题 · [伴随函子](./def.adjoint.md)

若 $F : \mathcal{C} \to \mathcal{D}$ 与 $G : \mathcal{D} \to \mathcal{C}$ 满足 $F\dashv G$，则对任意小指标范畴 $I$，**逐点作用**给出图范畴之间的伴随

$$F_{I} \dashv G_{I}, \qquad F_{I}(D) = F \circ D,\quad G_{I}(E) = G \circ E,$$

即 $\operatorname{Hom}_{\mathcal{D}^{I}}\bigl(F \circ D,\ E\bigr) \cong \operatorname{Hom}_{\mathcal{C}^{I}}\bigl(D,\ G \circ E\bigr)$。

## 为什么成立（入边，证明在 proofs/）
- …另有入边，续页见 [第 2 页](./prop.adjunction-extends-to-diagrams.2.md)

refs: Le Stum, An introduction to condensed mathematics, Exercise 1.63

## 说明
图之间的态射是自然变换，逐对象给出的箭头须与每条指标箭头相容。

引用：`prop.adjunction-extends-to-diagrams`（内容 v1.0.0）· CC BY 4.0 [LICENSE.txt](../LICENSE.txt)
