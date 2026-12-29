# 检验每个较小实数都不是上界
`imp.real-sup-approximation` · 推出 · strong 边 · 根 `../`

`def.bound` 界与确界 + `thm.real-ordered-field` ℝ 是完备有序域 → `prop.real-sup-approximation` 实数上确界的逼近判据

若 $u$ 是最小上界，则 $u-\varepsilon<u$ 不是上界，故有 $s\in S$ 不满足 $s\le u-\varepsilon$。由全序性，$u-\varepsilon<s$。

反之，任取 $S$ 的上界 $v$。若 $v<u$，取 $\varepsilon=u-v>0$，就有 $s\in S$ 满足 $s>u-\varepsilon=v$，与 $v$ 是上界矛盾。由全序性，$u\le v$。因此 $u$ 是最小上界。

对下界 $l$，取负反转实数的次序，所以 $-l$ 是 $-S=\{-s:s\in S\}$ 的上界，且 $l=\inf S$ 当且仅当 $-l=\sup(-S)$。对 $-S$ 和 $-l$ 应用已证结论，条件 $-l-\varepsilon<-s$ 就是 $s<l+\varepsilon$。
