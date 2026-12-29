# 右伴随存在的判据　`thm.right-adjoint-criterion`
右伴随存在 $\iff$ 可表示
layer 17 · 定理 · 伴随与反射 · 范畴论
[在星图里打开](../#n=thm.right-adjoint-criterion)　·　[节点索引](../index.md)

所属主题 · [伴随函子](./def.adjoint.md)

设两范畴局部小，并允许在容纳其对象与表示数据的更大宇宙中使用选择公理。函子 $F : \mathcal{C} \to \mathcal{D}$ 有右伴随 $\iff$ 对每个 $Y \in \mathcal{D}$，函子

$$\operatorname{Hom}_{\mathcal{D}}\bigl(F(-),\ Y\bigr) : \mathcal{C}^{\mathrm{op}} \to \mathbf{Set}$$

都可表示。

## 为什么成立（入边，证明在 proofs/）
- …另有入边，续页见 [第 2 页](./thm.right-adjoint-criterion.2.md)

refs: Mac Lane, Categories for the Working Mathematician, V.6

## 说明
若表示对象与表示同构已经逐个给定，构造函子在态射上的作用时无需再次选择。

引用：`thm.right-adjoint-criterion`（内容 v1.0.0）· CC BY 4.0 [LICENSE.txt](../LICENSE.txt)
