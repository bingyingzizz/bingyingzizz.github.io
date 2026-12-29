# 平移到零点，缩放增量得到统一界
`imp.fa-lincont-bounded` · 推出 · strong 边 · 根 `../`

`def.bounded-operator` 有界线性算子 + `def.metric-continuity` 度量空间的连续 + `def.lipschitz` Lipschitz 映射 + `def.linear-map` 线性映射 → `thm.linear-continuous-bounded` 连续 ⟺ 有界

若 $\|u(x)\|\le C\|x\|$，则 $\|u(x)-u(y)\|=\|u(x-y)\|\le C\|x-y\|$，所以 $u$ 是 Lipschitz 映射。反过来，若已知 Lipschitz 条件，上式最后的估计也成立。固定 $y$ 令 $x\to y$，右端趋于零，故 $u$ 处处连续，特别在某一点连续。

若 $u$ 在 $x_0$ 连续，令 $h\to0$，则 $u(h)=u(x_0+h)-u(x_0)\to0$。故它在零点连续。

最后，零点连续给出 $\delta>0$，使 $\|h\|<\delta$ 时 $\|u(h)\|<1$。对 $x\ne0$ 取 $h=\delta x/(2\|x\|)$，由线性有 $\|u(x)\|<2\|x\|/\delta$。零向量显然也满足非严格的界，因此 $u$ 有界。

> 平移是连续双射，线性使任一点的增量都可写成零点处的增量。
