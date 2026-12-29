# 逆像的张量公式与直像的内 Hom 公式　`prop.inverse-image-tensor`
拓扑斯逆像保持张量积，直像满足内 Hom 伴随公式
layer 27 · 命题 · 拓扑斯 · 范畴论
[在星图里打开](../#n=prop.inverse-image-tensor)　·　[节点索引](../index.md)

所属主题 · [阿贝尔层的张量积](./def.tensor-abelian-sheaf.md)

设 $f:\mathcal T\to\mathcal T'$ 是 Grothendieck 拓扑斯态射，$M,P\in\mathrm{Ab}(\mathcal T')$，$N\in\mathrm{Ab}(\mathcal T)$。有自然同构
$$f_*\underline{\mathrm{Hom}}(f^{-1}M,N)\cong\underline{\mathrm{Hom}}(M,f_*N),$$
$$f^{-1}(M\otimes_{\mathbb Z}P)\cong f^{-1}M\otimes_{\mathbb Z} f^{-1}P.$$

## 为什么成立（入边，证明在 proofs/）
- …另有入边，续页见 [第 2 页](./prop.inverse-image-tensor.2.md)

refs: B. Le Stum, An introduction to condensed mathematics (2025), Exercises 7.51–7.52, p. 141（第一式用直像，第二式的两个因子均取在目标拓扑斯）

## 说明
第一式将源拓扑斯中的内 Hom 用直像送到目标拓扑斯。第二式的两个张量因子都来自目标拓扑斯，所以可以分别取逆像。

引用：`prop.inverse-image-tensor`（内容 v1.0.0）· CC BY 4.0 [LICENSE.txt](../LICENSE.txt)
