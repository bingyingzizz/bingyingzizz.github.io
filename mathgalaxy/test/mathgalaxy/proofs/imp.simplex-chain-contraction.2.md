# 在顶点表开头添上最小顶点，构造收缩同伦
`imp.simplex-chain-contraction` · 推出 · strong 边 · 根 `../`

`def.simplicial-boundary` 边缘算子 + `def.chain-group` 链群 + `def.simplicial-homology` 单纯同调群 → `prop.simplex-chain-contraction` 单形的增广链复形可缩

设 $\sigma$ 的次数至少为一。若 $\sigma$ 不含 $v$，它的各面也不含 $v$。按 `def.simplicial-boundary` 的交替删点公式，删去首点得 $\sigma$，删去其余各点得 $-h\partial\sigma$，故 $\partial h\sigma=\sigma-h\partial\sigma$。若 $\sigma$ 含 $v$，则 $v$ 是首点，$h\sigma=0$。删去其他顶点所得的面都含 $v$，被 $h$ 送到零，只有删去 $v$ 的面留下，它带正号，经 $h$ 后恰为 $\sigma$，故 $h\partial\sigma=\sigma$。

于是 $h$ 是收缩同伦，每条增广闭链 $z$ 都等于 $\partial hz$。按 `def.simplicial-homology`，正次同调为零。零次时 $\ker\varepsilon=\operatorname{im}\partial_1$，而 $\varepsilon$ 满，故它诱导 $H_0(K)\cong\mathbb Z$。
