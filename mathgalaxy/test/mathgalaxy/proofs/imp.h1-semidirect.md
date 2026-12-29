# 同态截面由交叉同态参数化
`imp.h1-semidirect` · 推出 · strong 边 · 根 `../`

`thm.h1-crossed` 一维上同调与交叉同态 + `def.crossed-homomorphism` 交叉同态 + `prop.semidirect-construction` 半直积的群结构与内分解 + `prop.group-extension-action` 阿贝尔核的共轭作用 + `def.torsor` 群挠集 → `thm.h1-semidirect` 一维上同调与分裂扩张

由 `prop.group-extension-action`，扩张 $1 \to A \xrightarrow{i} E \xrightarrow{\pi} G \to 1$ 上的 $G$-模结构满足 $e\, i(a)\, e^{-1} = i(\pi(e) \cdot a)$。固定同态截面 $s$。

**1.** 任一集合截面唯一写成 $s_{d}(g) = i(d(g)) s(g)$（因为 $s'(g) s(g)^{-1} \in \ker \pi = i(A)$）。它是同态当且仅当
$$s_{d}(g_{1}) s_{d}(g_{2}) = i\bigl(d(g_{1}) + g_{1} d(g_{2})\bigr) s(g_{1} g_{2})$$
等于 $s_{d}(g_{1} g_{2})$，即 $d(g_{1} g_{2}) = d(g_{1}) + g_{1} d(g_{2})$。所以同态截面与 $Z^{1}(G, A)$ 一一对应。

> 续见 proofs/imp.h1-semidirect.2.md
