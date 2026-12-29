# 蛇引理在投射消解上传递平坦性
`imp-link.lazard-torflat` · 推出 · strong 边 · 根 `../`

`def.tor` 挠积 + `def.flat-module` 平坦模 + `thm.snake-lemma` 蛇引理 + `prop.tensor-right-exact` 张量函子右正合 + `prop.free-flat` 自由模平坦 + `thm.mod-enough-projectives` 足够多投射对象 → `prop.tor-flat-vanishing` 平坦与挠积消失

由 `thm.mod-enough-projectives` 对反环取 $F$ 的投射消解 $P_{\bullet} \to F$，记 $K_{0} = F$、$K_{n+1} = \ker(P_{n} \to K_{n})$，有短正合列 $0 \to K_{n+1} \to P_{n} \to K_{n} \to 0$。由`prop.free-flat`，投射模是平坦的。

> 续见 proofs/imp-link.lazard-torflat.2.md
