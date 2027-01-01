# 振幅判据 + 一致连续 $\implies$ 可积性三例
`imp.integrable-examples` · 推出 · strong 边 · 根 `../`

`thm.riemann-criterion` 可积的振幅判据 + `thm.uniform-continuity-compact` 紧集上连续 ⟹ 一致连续 + `lem.archimedean` Archimedes 性质 + `prop.archimedean-ordered-field-rational-density` 阿基米德有序域中有理数稠密 → `prop.integrable-examples` 哪些函数可积

**③ 有限个不连续点。** 设 $|f|\le M$，$M>0$。用有限个互不相交的相对开区间覆盖这些点，总长度小于 $\varepsilon/(4M)$，端点处用单侧区间。把各区间边界加入分割。坏区间闭包上的振幅至多 $2M$，故总贡献小于 $\varepsilon/2$。余下部分是有限个不含间断点的闭区间。由①在每个闭区间上分别加细，使其振幅和小于 $\varepsilon/(2k)$，其中 $k$ 为这些闭区间的个数。若余下部分为空则跳过这一步。合并分割后振幅和小于 $\varepsilon$。

> 续见 proofs/imp.integrable-examples.4.md
