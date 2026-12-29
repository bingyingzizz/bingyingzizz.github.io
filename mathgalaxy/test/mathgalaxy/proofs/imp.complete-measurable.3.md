# 先取可测零集包络，再用完备性吸收零集的子集
`imp.complete-measurable` · 推出 · strong 边 · 根 `../`

`def.complete-measure` 完备测度 + `def.ae` 几乎处处 + `prop.measurable-closure` 可测函数的封闭性 → `prop.complete-measurable` 完备性 ⟺ 不破坏可测性

**$(\Longleftarrow)$** 设 (a) 成立。取 $E \in \mathcal{M}$、$\mu(E) = 0$，$F \subseteq E$ 任意。令 $f \equiv 0$、$g := \chi_{F}$。$f$ 可测，$\{f \ne g\} = F \subseteq E$，所以 $f = g$ a.e.。由 (a) $g$ 可测，$F = g^{-1}(\{1\}) \in \mathcal{M}$。故零集的每个子集可测，$\mu$ 完备。（用 (b) 取常列 $f_n \equiv 0$、$f=\chi_F$ 同样得到。）$\blacksquare$
