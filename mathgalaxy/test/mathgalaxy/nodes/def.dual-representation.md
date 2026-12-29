# 对偶表示　`def.dual-representation`
对偶表示
layer 12 · 定义 · 群与代数表示 · 抽象代数
[在星图里打开](../#n=def.dual-representation)　·　[节点索引](../index.md)

设 $(V,\theta)$ 是 $A$ 的表示。对偶空间 $V^*=\operatorname{Hom}_F(V,F)$ 上的对偶作用为 $\theta^*(a)\ell=\ell\circ\theta(a)$。对 $a,b\in A$，有 $\theta^*(ab)\ell=\ell\circ\theta(a)\circ\theta(b)=\theta^*(b)\theta^*(a)\ell$，所以这是反代数 $A^{\mathrm{op}}$ 的表示。

对群表示 $(V,\rho)$，定义 $(\rho^*(g)\ell)(v)=\ell(\rho(g^{-1})v)$。在有限维的对偶基下，矩阵为 $\rho(g^{-1})^{\mathsf T}$。

## 为什么成立（入边，证明在 proofs/）
- …另有入边，续页见 [第 2 页](./def.dual-representation.2.md)

## 它能推出什么 / 谁在用它
- …另有出边，续页见 [第 4 页](./def.dual-representation.4.md)

refs: P. Etingof et al., Introduction to representation theory, arXiv:0901.0827v5, Definition 2.7, p. 24 and §3.4, p. 36

> 说明见 `notes/def.dual-representation.md`

引用：`def.dual-representation`（内容 v1.0.0）· CC BY 4.0 [LICENSE.txt](../LICENSE.txt)
