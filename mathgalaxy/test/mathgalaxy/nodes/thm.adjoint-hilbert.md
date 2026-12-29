# Hilbert 空间上伴随的存在与范数　`thm.adjoint-hilbert`
伴随算子存在且 $\|u^*\| = \|u\|$
layer 28 · 定理 · Hilbert 空间 · 泛函分析
[在星图里打开](../#n=thm.adjoint-hilbert)　·　[节点索引](../index.md)

特例 · [有限维伴随的存在唯一性](./prop.finite-adjoint.md)

设 $H, K$ 是 Hilbert 空间，$u \in B(H, K)$。则存在**唯一**的 $u^* \in B(K, H)$ 使

$$\langle u^*(x), y\rangle_H = \langle x, \, u(y)\rangle_K \qquad (x \in K,\ y \in H) ,$$

且 $\|u^*\| = \|u\|$。

## 它能推出什么 / 谁在用它
- ⇒ [`prop.unitary-criteria`](../nodes/prop.unitary-criteria.md) 酉算子的等价判据

- …另有出边，续页见 [第 4 页](./thm.adjoint-hilbert.4.md)

## 为什么成立（入边，证明在 proofs/）
- …另有入边，续页见 [第 2 页](./thm.adjoint-hilbert.2.md)

refs: W. Rudin, Functional Analysis, 2nd ed., §12.9, p. 311（原书取同一复 Hilbert 空间，此处也允许两个不同空间及实标量）

> 说明见 `notes/thm.adjoint-hilbert.md`

引用：`thm.adjoint-hilbert`（内容 v1.0.0）· CC BY 4.0 [LICENSE.txt](../LICENSE.txt)
