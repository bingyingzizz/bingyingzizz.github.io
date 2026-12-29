# 对有限锥通分并逐条细化
`imp.localization-functor-exact` · 推出 · strong 边 · 根 `../`

`prop.calculus-of-fractions` 分式演算下的局部化 + `def.limit` 极限/余极限 → `prop.localization-functor-exact` 右分式局部化保有限极限

设有限图的极限为 $(L,p_i)$，并给定局部化中从 $X$ 出发的锥。先把有限条锥腿写成右分式。由 Ore 条件，两条指向 $X$ 的分母有复合后仍在 $W$ 中的公共细化，归纳得到同一分母 $s:Y\to X$ 及分子 $a_i:Y\to D(i)$。若图为空，取恒等分母。

若 $Q(b)=Q(c)$，则同分母为恒等的两个分式等价，故存在 $t\in W$ 使 $bt=ct$。因此，对每条箭头 $\alpha:i\to j$，相容性允许进一步细化分母使 $D(\alpha)a_i=a_j$ 在原范畴中成立。有限次细化后全部等式同时成立，原来的极限给出唯一的 $a:Y\to L$。取 $Q(a)Q(s)^{-1}$ 即得所求分解。

> 续见 proofs/imp.localization-functor-exact.2.md
