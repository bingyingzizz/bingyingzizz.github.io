# 同态截面由交叉同态参数化
`imp.h1-semidirect` · 推出 · strong 边 · 根 `../`

`thm.h1-crossed` 一维上同调与交叉同态 + `def.crossed-homomorphism` 交叉同态 + `prop.semidirect-construction` 半直积的群结构与内分解 + `prop.group-extension-action` 阿贝尔核的共轭作用 + `def.torsor` 群挠集 → `thm.h1-semidirect` 一维上同调与分裂扩张

**2.** 对 $a \in A$，
$$i(a)^{-1} s_{d}(g) i(a) = i(-a + d(g))\, s(g)\, i(a) = i\bigl(d(g) + g \cdot a - a\bigr) s(g).$$
故 $s_{d}$ 与 $s_{d'}$ 是 $A$-共轭的，当且仅当 $d' - d$ 是主交叉同态 $g \mapsto g \cdot a - a$。于是 $A$-共轭类与 $Z^{1}/B^{1} = H^{1}(G, A)$（`thm.h1-crossed`）一一对应，$s_{d}$ 落在 $s$ 的类中当且仅当 $d \in B^{1}$。这个对应依赖基准截面 $s$ 的选取。

> 续见 proofs/imp.h1-semidirect.3.md
