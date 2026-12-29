# 对零化子取极大理想
`imp.module-zero-is-local` · 推出 · strong 边 · 根 `../`

`prop.module-localization-universal` 模局部化的良定义与泛性质 + `prop.maximal-prime` 极大理想是素理想 + `def.module-localization` 模的局部化 + `prop.annihilator-element-ideal` 元素的零化子是左理想 + `thm.maximal-ideal-existence` 极大理想存在定理 → `prop.module-zero-is-local` 零模是局部性质

零模的局部化仍为零，所以 (1) 推出 (2)。极大理想都是素理想，所以 (2) 推出 (3)。设 (3) 成立而有 $x\in M$ 非零。零化子 $I$（所有使 $rx=0$ 的 $r$）是理想且 $1\notin I$。由极大理想存在定理，$I$ 含于某个极大理想 $\mathfrak m$。

因 $x/1=0$ 于 $M_{\mathfrak m}$，由零判据，存在 $u\in R\setminus\mathfrak m$ 使 $ux=0$，即 $u\in I\subseteq\mathfrak m$，矛盾。 ∎

> 所证结论：$M=0$，当且仅当它在每个素理想处的局部化为零，也当且仅当它在每个极大理想处的局部化为零。
