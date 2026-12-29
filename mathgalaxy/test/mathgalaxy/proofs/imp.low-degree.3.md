# 低次微分及不动点提升的直接追踪
`imp.low-degree` · 推出 · strong 边 · 根 `../`

`thm.h1-crossed` 一维上同调与交叉同态 + `def.invariant-functor` 不变量函子 + `def.crossed-homomorphism` 交叉同态 → `prop.low-degree-exact` 低次正合列

**检验后两项。** 取值于 $A$ 的交叉同态在 $B$ 中成为上边缘，恰好意味着它等于某个 $z_b$。此时 $q(b)$ 是不动点，所以它的类来自 $\partial$。最后，若取值于 $B$ 的交叉同态 $z$ 满足 $qz=\delta^0c$，任取 $q(b)=c$，则 $z-\delta^0b$ 取值于 $A$，且与 $z$ 同类。反之，来自 $A$ 的类在 $C$ 中显然为零。这就验证了 $H^1(G,A)$ 和 $H^1(G,B)$ 处的正合性。

> 连接同态由不动点的任一提升给出。换一个提升只改变上边缘，不改变上同调类。
