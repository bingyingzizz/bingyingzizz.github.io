# 蛇引理在投射消解上传递平坦性
`imp-link.lazard-torflat` · 推出 · strong 边 · 根 `../`

`def.tor` 挠积 + `def.flat-module` 平坦模 + `thm.snake-lemma` 蛇引理 + `prop.tensor-right-exact` 张量函子右正合 + `prop.free-flat` 自由模平坦 + `thm.mod-enough-projectives` 足够多投射对象 → `prop.tor-flat-vanishing` 平坦与挠积消失

**(2) $\implies$ (1)。** $P_{1} \otimes N \to K_{1} \otimes N$ 满，且由张量右正合性，其核是 $P_2\otimes N$ 的像。故 $\operatorname{Tor}_{1}^{R}(F, N) = \ker(K_{1} \otimes N \to P_{0} \otimes N)$。给定 $0 \to N' \to N \to N'' \to 0$，对两行
$$K_{1} \otimes N' \to K_{1} \otimes N \to K_{1} \otimes N'' \to 0, \qquad 0 \to P_{0} \otimes N' \to P_{0} \otimes N \to P_{0} \otimes N''$$
与竖直映射用蛇引理（下行左端单因 $P_{0}$ 平坦），得正合列
$$\operatorname{Tor}_{1}^{R}(F, N'') \to F \otimes N' \to F \otimes N.$$
(2) 使左端为零，故 $F \otimes N' \to F \otimes N$ 单。

> 续见 proofs/imp-link.lazard-torflat.6.md
