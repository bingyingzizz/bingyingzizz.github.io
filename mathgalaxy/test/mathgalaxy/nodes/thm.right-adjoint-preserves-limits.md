# 伴随保极限与余极限　`thm.right-adjoint-preserves-limits`
右伴随保持极限，左伴随保持余极限
layer 14 · 定理 · 伴随与反射 · 范畴论
[在星图里打开](../#n=thm.right-adjoint-preserves-limits)　·　[节点索引](../index.md)

所属主题 · [伴随函子](./def.adjoint.md)

设 $F \dashv G$。则 $G$ **保持所有（在 $\mathcal{D}$ 中存在的）极限**：对每个图 $D : I \to \mathcal{D}$，

$$G\bigl(\varprojlim D\bigr) \;\cong\; \varprojlim\, (G \circ D)$$

对偶地，左伴随 $F$ **保持所有（在 $\mathcal{C}$ 中存在的）余极限**：对每个图 $E : I \to \mathcal{C}$，

$$\varinjlim\,(F \circ E) \;\cong\; F\bigl(\varinjlim E\bigr)$$

## 为什么成立（入边，证明在 proofs/）
- …另有入边，续页见 [第 2 页](./thm.right-adjoint-preserves-limits.2.md)

## 它能推出什么 / 谁在用它
- …另有出边，续页见 [第 4 页](./thm.right-adjoint-preserves-limits.4.md)

refs: Bernard Le Stum, An introduction to condensed mathematics (2025), Theorem 1.5.5

> 说明见 `notes/thm.right-adjoint-preserves-limits.md`

引用：`thm.right-adjoint-preserves-limits`（内容 v1.0.0）· CC BY 4.0 [LICENSE.txt](../LICENSE.txt)
