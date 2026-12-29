# 像与原像的包含判据　`prop.image-preimage-laws`
像与原像的包含判据
layer 5 · 命题 · 关系与函数 · 集合论
[在星图里打开](../#n=prop.image-preimage-laws)　·　[节点索引](../index.md)

所属主题 · [像与原像](./def.preimage.md)

设 $f:X\to Y$，$A\subseteq X$，$B\subseteq Y$。则
$$f(A)\subseteq B\iff A\subseteq f^{-1}(B).$$
有 $A\subseteq f^{-1}(f(A))$，对所有 $A$ 取等当且仅当 $f$ 单射。又有 $f(f^{-1}(B))=B\cap f(X)$，对所有 $B$ 都等于 $B$ 当且仅当 $f$ 满射。

## 它能推出什么 / 谁在用它
- ⇒ [`thm.schroder-bernstein`](../nodes/thm.schroder-bernstein.md) Schröder–Bernstein 定理
- ⇒ [`prop.cardinal-comparison-laws`](../nodes/prop.cardinal-comparison-laws.md) 基数比较的基本性质

- …另有出边，续页见 [第 3 页](./prop.image-preimage-laws.3.md)

## 为什么成立（入边，证明在 proofs/）
- …另有入边，续页见 [第 2 页](./prop.image-preimage-laws.2.md)

refs: Math 521 (UW–Madison, Spring 2010), §5.4, p. 11; Problem 5.9, p. 13; Definition 6.3, p. 14

引用：`prop.image-preimage-laws`（内容 v1.0.0）· CC BY 4.0 [LICENSE.txt](../LICENSE.txt)
