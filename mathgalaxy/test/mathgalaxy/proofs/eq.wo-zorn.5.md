# 良序定理 $\iff$ Zorn引理
`eq.wo-zorn` · 等价 · strong 边 · 根 `../`

`thm.wellordering` 良序定理 → `lem.zorn` Zorn 引理

3. 由 `lem.zorn`，取极大元 $(W, \preceq )$。
4. 若 $W \ne X$，取 $x \in X \setminus W$，在 $W \cup \{x\}$ 上定义序：保留 $W$ 上的 $\preceq$，补上 $x\preceq x$，并令所有 $w \in W$ 都 $\preceq x$（把 $x$ 放在最顶端）。

任一非空子集若遇到 $W$，取其与 $W$ 之交的最小元即可；否则该子集只有 $x$。因此这仍是良序，而且是 $(W, \preceq )$ 的严格延拓，与极大性矛盾。

故 $W = X$，即 $X$ 被良序化。

∎
