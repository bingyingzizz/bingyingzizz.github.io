# 振幅判据 + 一致连续 $\implies$ 可积性三例
`imp.integrable-examples` · 推出 · strong 边 · 根 `../`

`thm.riemann-criterion` 可积的振幅判据 + `thm.uniform-continuity-compact` 紧集上连续 ⟹ 一致连续 + `lem.archimedean` Archimedes 性质 + `prop.archimedean-ordered-field-rational-density` 阿基米德有序域中有理数稠密 → `prop.integrable-examples` 哪些函数可积

**④ Dirichlet 函数不可积。** 任取分割 $P$：每个小区间同时含有理数与无理数（稠密性），故 $M_i = 1$、$m_i = 0$，振幅和 $U - L = \sum \Delta x_i = b - a$ 与 $P$ 无关，永远不小于 $\varepsilon = b - a$。由振幅判据不可积。∎

> 连续部分用紧区间上的一致连续性，单调部分只需利用相邻端点值裂项。
