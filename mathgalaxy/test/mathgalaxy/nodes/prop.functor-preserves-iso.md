# 函子保同构　`prop.functor-preserves-iso`
函子把同构送到同构
layer 8 · 命题 · 函子与自然变换 · 范畴论
[在星图里打开](../#n=prop.functor-preserves-iso)　·　[节点索引](../index.md)

所属主题 · [函子](./def.functor.md)

设 $F : \mathcal{C} \to \mathcal{D}$ 是函子，$f : X \to Y$ 是 $\mathcal{C}$ 中的同构，逆为 $f^{-1} : Y \to X$。则 $F(f)$ 是同构，且

$$F(f)^{-1} = F\left(f^{-1}\right).$$

## 为什么成立（入边，证明在 proofs/）
- [`def.functor`](../nodes/def.functor.md) 函子 + [`def.isomorphism`](../nodes/def.isomorphism.md) 同构：对两条互逆等式分别应用函子　[proofs/imp.functor-preserves-iso.md](../proofs/imp.functor-preserves-iso.md)

- …另有入边，续页见 [第 2 页](./prop.functor-preserves-iso.2.md)

refs: Bernard Le Stum, An introduction to condensed mathematics (2025), Exercise 1.11, p. 16（逆的情形）；Tom Leinster, Basic Category Theory (Cambridge University Press, 2014), Exercise 1.2.21, p. 26

> 说明见 `notes/prop.functor-preserves-iso.md`

引用：`prop.functor-preserves-iso`（内容 v1.0.0）· CC BY 4.0 [LICENSE.txt](../LICENSE.txt)
