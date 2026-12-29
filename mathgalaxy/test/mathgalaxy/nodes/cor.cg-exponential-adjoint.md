# 紧生成空间的指数伴随　`cor.cg-exponential-adjoint`
$X \mapsto k(X \times Y) \;\dashv\; Z \mapsto kC(kY, Z)$
layer 18 · 推论 · 紧生成空间与弱 Hausdorff · 拓扑学
[在星图里打开](../#n=cor.cg-exponential-adjoint)　·　[节点索引](../index.md)

一般结论 · [指数函子的伴随性](./prop.exponential-adjunction.md)
所属主题 · [紧生成空间](./def.compactly-generated.md)

固定紧生成空间 $Y$。在紧生成空间范畴中有自然伴随
$$k(-\times Y)\dashv kC(Y,-),\qquad Z^Y=kC(Y,Z).$$

## 为什么成立（入边，证明在 proofs/）
- …另有入边，续页见 [第 2 页](./cor.cg-exponential-adjoint.2.md)

## 它能推出什么 / 谁在用它
- …另有出边，续页见 [第 4 页](./cor.cg-exponential-adjoint.4.md)

refs: B. Le Stum, An introduction to condensed mathematics (2025), Corollary 2.3.7, p. 53

## 说明
左伴随保余极限，故与固定紧生成空间作范畴积保余极限，特别保商映射（见 `prop.cg-product-quotient`）。右伴随保极限。不能据此推出沿任意映射的拉回保余极限，反例见 `ex.cg-colimits-not-universal`。

引用：`cor.cg-exponential-adjoint`（内容 v1.0.0）· CC BY 4.0 [LICENSE.txt](../LICENSE.txt)
