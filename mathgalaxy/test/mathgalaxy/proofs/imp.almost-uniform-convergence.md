# 分别控制逐点例外集和超水平集
`imp.almost-uniform-convergence` · 推出 · strong 边 · 根 `../`

`def.almost-uniform-convergence` 近一致收敛 + `def.ae-convergence` 几乎处处收敛 + `def.convergence-in-measure` 依测度收敛 + `thm.egorov` Егоров 定理 + `prop.measure-basic` 测度的基本性质 → `prop.almost-uniform-convergence` 近一致收敛与其他收敛方式

一致收敛时例外集可取空集。若近一致收敛，则对每个 $k\ge1$ 取可测集 $E_k$，使 $\mu(E_k)<2^{-k}$ 且在 $E_k^c$ 上一致收敛。$f_n(x)$ 不收敛到 $f(x)$ 的点 $x$ 必在 $\bigcap_k E_k$ 中，后者测度为零，故几乎处处收敛。

任给阈值 $t>0$ 和误差 $\varepsilon>0$，先取 $2^{-k}<\varepsilon$。由 $E_k^c$ 上的一致收敛，充分大时 $\{|f_n-f|>t\}\subseteq E_k$，故依测度收敛。有限测度时再接上 Egorov 定理。
