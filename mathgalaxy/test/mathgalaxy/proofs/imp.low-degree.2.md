# 低次微分及不动点提升的直接追踪
`imp.low-degree` · 推出 · strong 边 · 根 `../`

`thm.h1-crossed` 一维上同调与交叉同态 + `def.invariant-functor` 不变量函子 + `def.crossed-homomorphism` 交叉同态 → `prop.low-degree-exact` 低次正合列

**提升不动点。** 视 $A$ 为 $B$ 的子模，记商映射为 $q:B\to C$。限制到不动点后，$B^G\to C^G$ 的核是 $A^G$。对 $c\in C^G$ 任取原像 $b\in B$，令 $z_b(g)=gb-b$。它在 $C$ 中的像为零，且 $z_b(gh)=z_b(g)+gz_b(h)$，故 $z_b$ 是取值于 $A$ 的交叉同态。换一个原像 $b+a$ 只会使它增加 $\delta^0a$。于是 $\partial c=[z_b]$ 良定义，按提升相加可知它是同态。当且仅当 $z_b=\delta^0a$ 对某个 $a\in A$ 成立时，$b-a$ 是 $c$ 的不动点提升。这给出 $C^G$ 处的正合性。

> 续见 proofs/imp.low-degree.3.md
