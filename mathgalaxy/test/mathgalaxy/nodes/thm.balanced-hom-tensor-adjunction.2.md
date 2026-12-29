# 双模的张量与 Hom 伴随　`thm.balanced-hom-tensor-adjunction`　·　续页（第 2 页）
[在星图里打开](../#n=thm.balanced-hom-tensor-adjunction)　·　第 1 页 [nodes/thm.balanced-hom-tensor-adjunction.md](./thm.balanced-hom-tensor-adjunction.md)

## 陈述（续）
设 $R,S$ 是含幺环，$M$ 是右 $R$-模，$P$ 是右 $S$-模。令 $N$ 为 $(R,S)$-双模，（左 $R$、右 $S$，作用相容）。在右模范畴中取 Hom，并约定
$$(m\otimes n)s=m\otimes(ns),\qquad (hr)(n)=h(rn).$$
则有阿贝尔群的自然同构
$$\operatorname{Hom}_S(M\otimes_R N,P)\cong\operatorname{Hom}_R(M,\operatorname{Hom}_S(N,P)),\qquad f\longmapsto(m\mapsto(n\mapsto f(m\otimes n))).$$
固定 $N$，这给出从右 $R$-模到右 $S$-模的张量函子与反向 Hom 函子之间的伴随。特别地，$S=\mathbb Z$ 时 $P$ 只需是阿贝尔群，内层 Hom 取所有加法群同态。

> 续见 [nodes/thm.balanced-hom-tensor-adjunction.3.md](./thm.balanced-hom-tensor-adjunction.3.md)
