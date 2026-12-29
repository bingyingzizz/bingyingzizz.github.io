# 蛇引理在投射消解上传递平坦性
`imp-link.lazard-torflat` · 推出 · strong 边 · 根 `../`

`def.tor` 挠积 + `def.flat-module` 平坦模 + `thm.snake-lemma` 蛇引理 + `prop.tensor-right-exact` 张量函子右正合 + `prop.free-flat` 自由模平坦 + `thm.mod-enough-projectives` 足够多投射对象 → `prop.tor-flat-vanishing` 平坦与挠积消失

**(1) $\implies$ (3)。** 断言：若 $0 \to K \to P \to E \to 0$ 正合，$P$、$E$ 平坦，则 $K$ 平坦，且对每个左模 $N$，$0 \to K \otimes N \to P \otimes N \to E \otimes N \to 0$ 正合。取正合列 $0 \to L \to G \to N \to 0$，$G$ 自由。考虑两行
$$K \otimes L \to P \otimes L \to E \otimes L \to 0, \qquad 0 \to K \otimes G \to P \otimes G \to E \otimes G$$
（上行由右正合，下行因 $G$ 自由）。中间竖直映射 $P \otimes L \to P \otimes G$ 单（$P$ 平坦），右边 $E \otimes L \to E \otimes G$ 单（$E$ 平坦）。蛇引理给出正合列 $\ker(E\otimes L \to E \otimes G) = 0 \to K \otimes N \to P \otimes N$，故 

> 续见 proofs/imp-link.lazard-torflat.3.md
