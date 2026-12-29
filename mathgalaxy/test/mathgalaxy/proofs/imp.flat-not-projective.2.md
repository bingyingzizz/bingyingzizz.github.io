# 用无挠性判定平坦，用可除性排除自由模的直和项
`imp.flat-not-projective` · 推出 · strong 边 · 根 `../`

`prop.pid-torsionfree-flat` 主理想整环上的平坦判据 + `def.torsion-free-module` 无挠模 + `prop.projective-module-summand` 投射模的直和项判据 + `def.divisible-group` 可除群 → `ex.flat-not-projective` 平坦但不投射

**投射性的障碍。** 对任意群同态 $h:\mathbb Q\to\mathbb Z$、$q\in\mathbb Q$ 和正整数 $n$，有 $h(q)=n h(q/n)$。整数中只有零能被所有正整数整除，故 $h=0$。若 $\mathbb Q$ 投射，按 `prop.projective-module-summand` 就有自由模 $F=\bigoplus_{i\in I}\mathbb Z$ 和 $s:\mathbb Q\to F$、$u:F\to\mathbb Q$ 满足 $us=1_{\mathbb Q}$。但每个坐标投影与 $s$ 的复合都是零，所以 $s=0$，矛盾。

> 续见 proofs/imp.flat-not-projective.3.md
