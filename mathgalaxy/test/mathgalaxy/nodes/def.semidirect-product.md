# 半直积　`def.semidirect-product`
半直积 $H\rtimes_{\varphi}G$
layer 9 · 定义 · 群上同调 · 同调代数+抽象代数
[在星图里打开](../#n=def.semidirect-product)　·　[节点索引](../index.md)

相关性质与结果 · [半直积的群结构与内分解](./prop.semidirect-construction.md) · [半直积的可解性](./cor.semidirect-product-solvable.md)

设 $H$、$G$ 是群，$\varphi : G \to \operatorname{Aut}(H)$ 是群同态。**半直积** $H \rtimes_{\varphi} G$ 的底层集合是 $H \times G$，乘法取

$$(h_{1}, g_{1})(h_{2}, g_{2}) := \bigl(h_{1}\, \varphi(g_{1})(h_{2}),\ g_{1} g_{2}\bigr).$$

## 为什么成立（入边，证明在 proofs/）
- …另有入边，续页见 [第 2 页](./def.semidirect-product.2.md)

## 它能推出什么 / 谁在用它
- …另有出边，续页见 [第 3 页](./def.semidirect-product.3.md)

refs: J. S. Milne, Group Theory, v4.01, Definition 3.8 and Proposition 3.10, pp. 46–47

## 说明
运算给出的群结构和两个因子的地位见 `prop.semidirect-construction`。分裂扩张中的截面及其共轭关系见 `thm.h1-semidirect`。

引用：`def.semidirect-product`（内容 v1.0.0）· CC BY 4.0 [LICENSE.txt](../LICENSE.txt)
