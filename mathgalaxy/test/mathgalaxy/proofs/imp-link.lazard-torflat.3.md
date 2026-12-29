# 蛇引理在投射消解上传递平坦性
`imp-link.lazard-torflat` · 推出 · strong 边 · 根 `../`

`def.tor` 挠积 + `def.flat-module` 平坦模 + `thm.snake-lemma` 蛇引理 + `prop.tensor-right-exact` 张量函子右正合 + `prop.free-flat` 自由模平坦 + `thm.mod-enough-projectives` 足够多投射对象 → `prop.tor-flat-vanishing` 平坦与挠积消失

$K \otimes N \to P \otimes N$ 单。由此所求短列正合。再对单射 $N' \rightarrowtail N$：$K \otimes N' \to P \otimes N' \to P \otimes N$ 两步都单，且等于 $K \otimes N' \to K \otimes N \to P \otimes N$，故 $K \otimes N' \to K \otimes N$ 单，即 $K$ 平坦。

> 续见 proofs/imp-link.lazard-torflat.4.md
