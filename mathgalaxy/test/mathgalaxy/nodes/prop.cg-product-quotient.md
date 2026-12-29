# 紧生成范畴的积保商　`prop.cg-product-quotient`
紧生成空间的范畴积保持商映射
layer 19 · 命题 · 紧生成空间与弱 Hausdorff · 拓扑学
[在星图里打开](../#n=prop.cg-product-quotient)　·　[节点索引](../index.md)

设 $q:X\twoheadrightarrow Q$ 是通常的商映射，$X$ 紧生成，$Z$ 紧生成。则 $Q$ 紧生成，且
$$q\boxtimes\operatorname{id}_Z:k(X\times Z)\longrightarrow k(Q\times Z)$$
仍是商映射。

## 为什么成立（入边，证明在 proofs/）
- …另有入边，续页见 [第 2 页](./prop.cg-product-quotient.2.md)

## 它能推出什么 / 谁在用它
- …另有出边，续页见 [第 5 页](./prop.cg-product-quotient.5.md)

refs: B. Le Stum, An introduction to condensed mathematics (2025), Proposition 2.3.4 and following paragraph, p. 52; Corollary 2.3.7 and first consequence, p. 53 (product preserves colimits)

## 说明
只有范畴积（乘固定对象）保商，不是任意基变换保商。反例见 `ex.cg-colimits-not-universal`。局部紧 Hausdorff 因子时普通积即紧生成，见 `cor.cg-product`；有关普通商映射与普通积的结论见 `thm.quotient-product`。

引用：`prop.cg-product-quotient`（内容 v1.0.0）· CC BY 4.0 [LICENSE.txt](../LICENSE.txt)
