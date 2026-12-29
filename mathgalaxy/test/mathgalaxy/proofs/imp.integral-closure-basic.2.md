# 有限生成代数与行列式技巧
`imp.integral-closure-basic` · 推出 · strong 边 · 根 `../`

`def.integral-closure-in-ring` 环中的整闭包 + `def.finitely-generated-module` 有限生成模 + `prop.adjugate-identity` 古典伴随矩阵恒等式 → `prop.integral-closure-basic` 整闭包与整性的传递性

因此 $a,b$ 整于 $C$ 则 $a+b,-a,ab$ 都属于有限 $C$-代数 $C[a,b]$，也整于 $C$，故整元构成子环。若 $t$ 整于 $B$ 且 $B$ 整于 $C$，其首一方程的有限个系数生成有限 $C$-代数 $D_0$，而 $D_0[t]$ 又有限于 $D_0$，组合两组有限生成元得它有限于 $C$；上述行列式论证推出 $t$ 整于 $C$。这同时证明整闭包整闭。

最后，整方程沿保幺环映射仍为整方程，所以 $\widetilde C_A$ 的像整于 $C$ 的像。由传递性，在 $A'$ 中整于前者的元素必整于后者；反向由包含关系直接得到。
