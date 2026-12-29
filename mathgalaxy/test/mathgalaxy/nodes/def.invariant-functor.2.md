# 不变量函子　`def.invariant-functor`　·　续页（第 2 页）
[在星图里打开](../#n=def.invariant-functor)　·　第 1 页 [nodes/def.invariant-functor.md](./def.invariant-functor.md)

## 陈述（续）
设 $R$ 为交换含幺环，$G$ 为群，$M$ 是左 $R[G]$-模。对 $g \in G$ 记 $g - 1 : M \to M$ 为 $R$-线性映射 $m \mapsto g \cdot m - m$。$M$ 的**不变量子模**是

$$M^{G} := \bigcap_{g \in G} \ker\bigl(g - 1\bigr) \;\subseteq\; M .$$

$M \mapsto M^{G}$、$f \mapsto f|_{M^{G}}$ 构成**不变量函子**

$$(-)^{G} : R[G]\text{-}\mathbf{Mod} \longrightarrow R\text{-}\mathbf{Mod} .$$

其表示与左正合性见 `prop.invariants-evaluation`。

> 续见 [nodes/def.invariant-functor.3.md](./def.invariant-functor.3.md)
