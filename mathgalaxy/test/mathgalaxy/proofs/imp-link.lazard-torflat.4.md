# 蛇引理在投射消解上传递平坦性
`imp-link.lazard-torflat` · 推出 · strong 边 · 根 `../`

`def.tor` 挠积 + `def.flat-module` 平坦模 + `thm.snake-lemma` 蛇引理 + `prop.tensor-right-exact` 张量函子右正合 + `prop.free-flat` 自由模平坦 + `thm.mod-enough-projectives` 足够多投射对象 → `prop.tor-flat-vanishing` 平坦与挠积消失

归纳得每个 $K_{n}$ 平坦，每条 $0 \to K_{n+1} \otimes N \to P_{n} \otimes N \to K_{n} \otimes N \to 0$ 正合。拼起来，$P_{\bullet} \otimes N$ 在正次数正合，故 $\operatorname{Tor}_{n}^{R}(F, N) = H_{n}(P_{\bullet} \otimes N) = 0$（$n \ge 1$）。

**(3) $\implies$ (2)** 取 $n = 1$。

> 续见 proofs/imp-link.lazard-torflat.5.md
