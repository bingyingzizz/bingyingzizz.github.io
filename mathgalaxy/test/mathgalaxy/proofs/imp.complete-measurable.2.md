# 先取可测零集包络，再用完备性吸收零集的子集
`imp.complete-measurable` · 推出 · strong 边 · 根 `../`

`def.complete-measure` 完备测度 + `def.ae` 几乎处处 + `prop.measurable-closure` 可测函数的封闭性 → `prop.complete-measurable` 完备性 ⟺ 不破坏可测性

(b) 设 $f_n$ 可测，取 $N \in \mathcal{M}$、$\mu(N)=0$，使 $f_n(x)\to f(x)$ 对 $x\notin N$ 成立。在 $N^c$ 上令 $h_n=f_n$、$h=f$，在 $N$ 上令 $h_n=h=0$。由可测分片知各 $h_n$ 可测，且处处收敛到 $h$。扩充实值时取上极限，复值时分别对实部和虚部取上极限，均得 $h$ 可测（`prop.measurable-closure`）。又 $f = h$ 于 $N^c$，由 (a) $f$ 可测。

> 续见 proofs/imp.complete-measurable.3.md
