# 在单位元处求值，再用推前与括号可交换
`imp.mf-left-invariant` · 推出 · strong 边 · 根 `../`

`def.left-invariant-field` 左不变向量场 + `def.lie-group` Lie 群 + `prop.vector-fields-lie-algebra` 光滑向量场的 Lie 代数 + `prop.differential-chain-rule` 切映射的链式法则 + `def.lie-bracket` Lie 括号 + `prop.related-vector-fields` 相关向量场的括号 + `def.lie-algebra-of-group` Lie 群的 Lie 代数 → `prop.left-invariant-fields` 左不变场的求值与括号

乘法光滑，故 $(g,t)\mapsto f(g\,c(t))$ 在 $W\times\{0\}$ 的一个邻域上光滑，它对 $t$ 的偏导在 $t=0$ 处是 $g$ 的光滑函数。取 $f$ 为坐标函数，即知 $\tilde v$ 的各分量光滑。若 $X$ 只是逐点指定并满足左不变等式，第一段给出 $X=\widetilde{X_e}$，因而 $X$ 也光滑。

所以求值映射是双射。它显然线性，故为线性同构，左不变向量场的空间维数为 $\dim G$。

> 续见 proofs/imp.mf-left-invariant.4.md
